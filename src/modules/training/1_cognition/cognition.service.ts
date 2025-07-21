import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Op } from 'sequelize';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/sequelize';
import { EmotionQuizAttempt } from 'src/shared/entities/training/1_cognition/attempt.entity';
import { EmotionQuiz } from 'src/shared/entities/training/1_cognition/quiz.entity';
import { Child } from 'src/shared/entities/users/child.entity';
import { Sentiment } from 'src/shared/enums/sentiments.enum';
import * as AWS from 'aws-sdk';

@Injectable()
export class CognitionService {
  private readonly s3Client: AWS.S3;
  private readonly bucketName: string;
  private readonly emotionFolders: string[];

  constructor(
    private readonly configService: ConfigService,
    @InjectModel(EmotionQuiz)
    private readonly emotionQuizModel: typeof EmotionQuiz,
    @InjectModel(EmotionQuizAttempt)
    private readonly emotionQuizAttemptModel: typeof EmotionQuizAttempt,
    @InjectModel(Child)
    private readonly childModel: typeof Child,
  ) {
    this.s3Client = new AWS.S3({
      region: 'ap-northeast-2',
      accessKeyId: this.configService.get<string>('AWS_S3_ACCESS_KEY'),
      secretAccessKey: this.configService.get<string>(
        'AWS_S3_SECRET_ACCESS_KEY',
      ),
    });

    this.bucketName = this.configService.get<string>('AWS_DS_BUCKET')!;
    this.emotionFolders = [
      'anger/',
      'contempt/',
      'disgust/',
      'fear/',
      'happy/',
      // 'neutral/',
      'sad/',
      'surprise/',
    ];
  }

  async createSession(childUuid: string) {
    const child = await this.findChildByUuid(childUuid);
    await this.cleanupOrphanedAttempt(child.uuid);

    const attempt = await this.emotionQuizAttemptModel.create({
      childId: child.uuid,
      startTime: new Date(),
    });

    return {
      attemptId: attempt.uuid,
      message: 'Session started successfully',
      startTime: attempt.createdAt,
    };
  }

  async generateQuiz(attemptUuid: string) {
    const attempt = await this.findAttemptByUuid(attemptUuid);

    // 이미 종료된 attempt인지 확인
    if (attempt.endTime) {
      throw new BadRequestException('Attempt already ended');
    }

    const quizData = await this.getRandomImageFromS3();
    const options = this.generateQuizOptions(quizData.label);

    const quiz = await this.emotionQuizModel.create({
      attemptId: attempt.uuid,
      quizImageUrl: quizData.imageUrl,
      title: '주어진 얼굴을 보고 감정을 맞춰보세요!',
      options: options,
      correctIndex: options.indexOf(
        Sentiment[`${quizData.label}`.toUpperCase()],
      ),
      loadedAt: new Date(),
    });

    await attempt.increment('totalQuestions');

    return {
      quizId: quiz.uuid,
      imageUrl: quiz.quizImageUrl,
      title: quiz.title,
      options: quiz.options,
    };
  }

  async submitQuizAnswer(
    childId: string,
    quizId: string,
    selectedIndex: number,
  ) {
    await this.findChildByUuid(childId);
    const quiz = await this.findQuizByUuid(quizId);

    // 해당 attempt가 종료되었는지 확인
    const attempt = await this.findAttemptByUuid(quiz.attemptId);
    if (attempt.endTime) {
      throw new BadRequestException('Session already ended');
    }

    this.validateQuizNotAnswered(quiz);

    const answerResult = await this.processQuizAnswer(quiz, selectedIndex);
    const sessionEndResult = await this.checkAndHandleSessionEnd(
      quiz,
      answerResult.isCorrect,
    );

    const averageTime =
      (attempt.averageTimeSeconds * attempt.totalQuestions +
        quiz.timeTakenSeconds) /
      (attempt.totalQuestions + 1);
    await attempt.update({ averageTimeSeconds: averageTime });

    return {
      isCorrect: answerResult.isCorrect,
      selectedOption: answerResult.selectedOption,
      correctOption: answerResult.correctOption,
      timeTakenSeconds: answerResult.timeTakenSeconds,
      ended: sessionEndResult.isEnded,
    };
  }

  async getSessionResult(childId: string, sessionId: string) {
    await this.findChildByUuid(childId);
    const attempt = await this.findAttemptWithQuizzes(sessionId);

    return {
      sessionId: attempt.uuid,
      totalQuestions: attempt.totalQuestions,
      correctAnswers: attempt.correctAnswers,
      accuracy: attempt.totalScore,
      averageTimeSeconds: attempt.averageTimeSeconds,
      startTime: attempt.startTime,
      endTime: attempt.endTime,
      duration: this.calculateAttemptDuration(attempt),
      quizzes: this.formatQuizResults(attempt.quizzes),
    };
  }

  private async findChildByUuid(childId: string): Promise<Child> {
    const child = await this.childModel.findOne({
      where: { uuid: childId },
    });
    if (!child) {
      throw new BadRequestException('Child not found');
    }
    return child;
  }

  private async findAttemptByUuid(
    attemptId: string,
  ): Promise<EmotionQuizAttempt> {
    const attempt = await this.emotionQuizAttemptModel.findOne({
      where: { uuid: attemptId },
    });
    if (!attempt) {
      throw new BadRequestException('Attempt not found');
    }
    return attempt;
  }

  private async findQuizByUuid(quizId: string): Promise<EmotionQuiz> {
    const quiz = await this.emotionQuizModel.findByPk(quizId);
    if (!quiz) {
      throw new BadRequestException('Quiz not found');
    }
    return quiz;
  }

  private async findAttemptWithQuizzes(
    attemptUuid: string,
  ): Promise<EmotionQuizAttempt> {
    const attempt = await this.emotionQuizAttemptModel.findOne({
      where: { uuid: attemptUuid },
      include: [
        {
          model: EmotionQuiz,
          as: 'quizzes',
          where: { answeredAt: { [Op.ne]: null } },
          required: false,
        },
      ],
    });

    if (!attempt) {
      throw new NotFoundException('Attempt not found');
    }
    return attempt;
  }

  private async cleanupOrphanedAttempt(childUuid: string): Promise<void> {
    const lastAttempt = await this.emotionQuizAttemptModel.findOne({
      where: {
        childId: childUuid,
        endTime: null,
      },
      order: [['createdAt', 'DESC']],
    });

    if (!lastAttempt) return;

    await this.emotionQuizModel.destroy({
      where: { attemptId: lastAttempt.uuid },
    });

    await this.emotionQuizAttemptModel.destroy({
      where: { uuid: lastAttempt.uuid },
    });
  }

  private async getRandomImageFromS3() {
    const emotionFolder =
      this.emotionFolders[
        Math.floor(Math.random() * this.emotionFolders.length)
      ];

    const params = {
      Bucket: this.bucketName,
      Prefix: emotionFolder,
    };

    const response = await this.s3Client.listObjectsV2(params).promise();

    const pngFiles = (response.Contents || [])
      .filter(
        (obj) =>
          obj.Key &&
          (obj.Key.endsWith('.png') ||
            obj.Key.endsWith('.jpg') ||
            obj.Key.endsWith('.jpeg')),
      )
      .map((obj) => obj.Key!);

    if (pngFiles.length === 0) {
      throw new InternalServerErrorException(
        `No image files found in folder ${emotionFolder}`,
      );
    }

    const randomFile = pngFiles[Math.floor(Math.random() * pngFiles.length)];
    const imageUrl = `${this.configService.get<string>('AWS_S3_DSCF_URL')}/${randomFile}`;
    const label = emotionFolder.replace('/', '');

    return {
      imageUrl,
      label,
    };
  }

  private generateQuizOptions(correctLabel: string): string[] {
    const correctAnswer = Sentiment[`${correctLabel}`.toUpperCase()];
    const allSentiments = Object.values(Sentiment);
    const availableSentiments = allSentiments.filter(
      (sentiment) => sentiment !== correctAnswer,
    );

    const wrongAnswers: string[] = [];
    for (let i = 0; i < 3; i++) {
      const randomIndex = Math.floor(
        Math.random() * availableSentiments.length,
      );
      wrongAnswers.push(availableSentiments[randomIndex]);
      availableSentiments.splice(randomIndex, 1);
    }

    const options = [correctAnswer, ...wrongAnswers];
    return options.sort(() => Math.random() - 0.5);
  }

  private validateQuizNotAnswered(quiz: EmotionQuiz): void {
    if (quiz.answeredAt) {
      throw new BadRequestException('Quiz already answered');
    }
  }

  private async processQuizAnswer(quiz: EmotionQuiz, selectedIndex: number) {
    const selectedOption = quiz.options[selectedIndex];
    const isCorrect = quiz.correctIndex === selectedIndex;

    quiz.selectedOption = selectedOption;
    quiz.isCorrect = isCorrect;
    quiz.answeredAt = new Date();

    if (quiz.loadedAt) {
      const timeTakenMs = quiz.answeredAt.getTime() - quiz.loadedAt.getTime();
      quiz.timeTakenSeconds = Math.floor(timeTakenMs / 1000);
    }

    await quiz.save();

    return {
      isCorrect,
      selectedOption,
      correctOption: quiz.options[quiz.correctIndex],
      timeTakenSeconds: quiz.timeTakenSeconds,
    };
  }

  private async checkAndHandleSessionEnd(
    quiz: EmotionQuiz,
    isCorrect: boolean,
  ) {
    if (!isCorrect) {
      return { isEnded: false };
    }

    const attempt = await this.emotionQuizAttemptModel.findOne({
      where: { uuid: quiz.attemptId },
    });

    if (!attempt) {
      return { isEnded: false };
    }

    await attempt.increment('correctAnswers');
    await attempt.increment('totalScore');

    await attempt.reload();

    if (attempt.correctAnswers < 10) {
      return { isEnded: false };
    }

    await this.finalizeSession(attempt);
    return { isEnded: true };
  }

  private async finalizeSession(attempt: EmotionQuizAttempt): Promise<void> {
    const allQuizzes = await this.emotionQuizModel.findAll({
      where: {
        attemptId: attempt.uuid,
        timeTakenSeconds: { [Op.ne]: null },
      },
    });

    const totalTime = allQuizzes.reduce(
      (sum, quiz) => sum + quiz.timeTakenSeconds,
      0,
    );
    const averageTime =
      allQuizzes.length > 0 ? Math.round(totalTime / allQuizzes.length) : 0;

    const accuracy = Math.round(
      (attempt.correctAnswers / attempt.totalQuestions) * 100,
    );

    await attempt.update({
      totalScore: accuracy,
      averageTimeSeconds: averageTime,
      endTime: new Date(),
    });
  }

  private calculateAttemptDuration(attempt: EmotionQuizAttempt): number {
    if (!attempt.endTime) return 0;
    return Math.floor(
      (attempt.endTime.getTime() - attempt.startTime.getTime()) / 1000,
    );
  }

  private formatQuizResults(quizzes: EmotionQuiz[]) {
    return quizzes.map((quiz) => ({
      quizId: quiz.uuid,
      isCorrect: quiz.isCorrect,
      selectedOption: quiz.selectedOption,
      correctOption: quiz.options[quiz.correctIndex],
      timeTakenSeconds: quiz.timeTakenSeconds,
      answeredAt: quiz.answeredAt,
    }));
  }
}
