import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Op } from 'sequelize';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/sequelize';
import { EmotionQuizAttempt } from 'src/shared/entities/training/1_cognition/attempt.entity';
import { EmotionQuiz } from 'src/shared/entities/training/1_cognition/quiz.entity';
import { TrainingSession } from 'src/shared/entities/training/training.entity';
import { Child } from 'src/shared/entities/users/child.entity';
import { HttpService } from '@nestjs/axios';
import { CogQuizGenerateRespDto } from './dto/external-api.dto';
import { firstValueFrom } from 'rxjs';
import { Sentiment } from 'src/shared/enums/sentiments.enum';

@Injectable()
export class CognitionService {
  constructor(
    private readonly configService: ConfigService,
    @InjectModel(TrainingSession)
    private readonly trainingSessionModel: typeof TrainingSession,
    @InjectModel(EmotionQuiz)
    private readonly emotionQuizModel: typeof EmotionQuiz,
    @InjectModel(EmotionQuizAttempt)
    private readonly emotionQuizAttemptModel: typeof EmotionQuizAttempt,
    @InjectModel(Child)
    private readonly childModel: typeof Child,
    private readonly httpService: HttpService,
  ) {}

  async createSession(childId: string) {
    const child = await this.findChildByUuid(childId);
    await this.cleanupOrphanedSession(child.uuid);

    const trainingSession = await this.trainingSessionModel.create({
      childId: child.uuid,
      startTime: new Date(),
      stageNumber: 1,
      sessionType: 'cognition',
    });

    const attempt = await this.emotionQuizAttemptModel.create({
      trainingSessionId: trainingSession.uuid,
    });

    return {
      sessionId: trainingSession.uuid,
      attemptId: attempt.uuid,
      message: 'Session started successfully',
      startTime: trainingSession.createdAt,
    };
  }

  async generateQuiz(childId: string, attemptId: string) {
    await this.findChildByUuid(childId);
    const attempt = await this.findAttemptByUuid(attemptId);

    const quizData = await this.fetchQuizFromExternalAPI();
    const options = this.generateQuizOptions(quizData.label);

    const quiz = await this.emotionQuizModel.create({
      attemptId: attempt.uuid,
      quizImageUrl: quizData.imageUrl,
      title: '주어진 얼굴을 보고 감정을 맞춰보세요!',
      options: options,
      correctIndex: options.indexOf(Sentiment[quizData.label]),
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

    this.validateQuizNotAnswered(quiz);

    const answerResult = await this.processQuizAnswer(quiz, selectedIndex);
    const sessionEndResult = await this.checkAndHandleSessionEnd(
      quiz,
      answerResult.isCorrect,
    );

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
    const session = await this.findSessionByUuid(sessionId);
    const attempt = await this.findAttemptWithQuizzes(session.uuid);

    return {
      sessionId: session.uuid,
      totalQuestions: attempt.totalQuestions,
      correctAnswers: attempt.correctAnswers,
      accuracy: attempt.totalScore,
      averageTimeSeconds: attempt.averageTimeSeconds,
      startTime: session.startTime,
      endTime: session.endTime,
      duration: this.calculateSessionDuration(session),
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

  private async findSessionByUuid(sessionId: string): Promise<TrainingSession> {
    const session = await this.trainingSessionModel.findOne({
      where: { uuid: sessionId },
    });
    if (!session) {
      throw new BadRequestException('Session not found');
    }
    return session;
  }

  private async findAttemptWithQuizzes(
    sessionUuid: string,
  ): Promise<EmotionQuizAttempt> {
    const attempt = await this.emotionQuizAttemptModel.findOne({
      where: { trainingSessionId: sessionUuid },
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
      throw new NotFoundException('Attempt not found for this session');
    }
    return attempt;
  }

  private async cleanupOrphanedSession(childUuid: string): Promise<void> {
    const lastSession = await this.trainingSessionModel.findOne({
      where: {
        childId: childUuid,
        sessionType: 'cognition',
        endTime: null,
      },
      order: [['createdAt', 'DESC']],
    });

    if (!lastSession) return;

    const orphanedAttempt = await this.emotionQuizAttemptModel.findOne({
      where: { trainingSessionId: lastSession.uuid },
    });

    if (orphanedAttempt) {
      await this.emotionQuizModel.destroy({
        where: { attemptId: orphanedAttempt.uuid },
      });
      await this.emotionQuizAttemptModel.destroy({
        where: { trainingSessionId: lastSession.uuid },
      });
    }

    await this.trainingSessionModel.destroy({
      where: { uuid: lastSession.uuid },
    });
  }

  private async fetchQuizFromExternalAPI(): Promise<CogQuizGenerateRespDto> {
    const { data: response } = await firstValueFrom(
      this.httpService.get<CogQuizGenerateRespDto>('/cognition/random-card'),
    );
    return response;
  }

  private generateQuizOptions(correctLabel: string): string[] {
    const correctAnswer = Sentiment[correctLabel];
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
    });

    const session = await this.trainingSessionModel.findOne({
      where: { uuid: attempt.trainingSessionId },
    });

    if (session) {
      await this.endSession(session.uuid);
    }
  }

  private async endSession(sessionId: string): Promise<void> {
    const session = await this.trainingSessionModel.findOne({
      where: { uuid: sessionId },
    });
    if (session && !session.endTime) {
      session.endTime = new Date();
      await session.save();
    }
  }

  private calculateSessionDuration(session: TrainingSession): number {
    if (!session.endTime) return 0;
    return Math.floor(
      (session.endTime.getTime() - session.startTime.getTime()) / 1000,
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
