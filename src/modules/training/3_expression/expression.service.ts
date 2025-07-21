import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Expression } from 'src/shared/entities/training/3_expression/expression.entity';
import { ConfigService } from '@nestjs/config';
import { ExpressionSession } from 'src/shared/entities/training/3_expression/session.entity';
import { Child } from 'src/shared/entities/users/child.entity';
import { UpdateExpressionDto } from './dto/expression.dto';

@Injectable()
export class ExpressionService {
  constructor(
    private readonly configService: ConfigService,
    @InjectModel(Expression)
    private readonly expressionModel: typeof Expression,
    @InjectModel(ExpressionSession)
    private readonly expressionSessionModel: typeof ExpressionSession,
    @InjectModel(Child)
    private readonly childModel: typeof Child,
  ) {}

  async createExpression(childId: string, targetSentiment: string) {
    const child = await this.findChildByUuid(childId);

    // targetSentiment 검증
    const validSentiments = [
      'happy',
      'sad',
      'angry',
      'surprised',
      'disgusted',
      'fearful',
      'neutral',
    ];
    if (!validSentiments.includes(targetSentiment)) {
      throw new BadRequestException(
        `Invalid sentiment. Must be one of: ${validSentiments.join(', ')}`,
      );
    }

    let session = await this.findActiveSession(child.uuid);
    if (!session) {
      session = await this.expressionSessionModel.create({
        childId: child.uuid,
        startTime: new Date(),
      });
    }

    const expression = await this.expressionModel.create({
      expressionSessionId: session.uuid,
      targetSentiment: targetSentiment as any, // Sentiment enum으로 캐스팅
    });

    return {
      expressionId: expression.uuid,
      message: 'Expression created successfully',
    };
  }

  async getExpressions(childId: string) {
    await this.findChildByUuid(childId);

    const expressions = await this.expressionModel.findAll({
      include: [
        {
          model: this.expressionSessionModel,
          where: { childId },
          attributes: [],
        },
      ],
      order: [['createdAt', 'DESC']],
    });

    return {
      expressions: expressions.map((expression) => ({
        expressionId: expression.uuid,
        summary: expression.targetSentiment,
        videoUrl: expression.childVideoURL,
        accuracy: expression.expressionAccuracyScore,
        createdAt: expression.createdAt,
      })),
    };
  }

  async deleteExpression(childId: string, expressionId: string) {
    await this.findChildByUuid(childId);

    const expression = await this.findExpressionByUuid(expressionId);

    const session = await this.expressionSessionModel.findOne({
      where: { uuid: expression.expressionSessionId },
    });

    if (!session || session.childId !== childId) {
      throw new BadRequestException('Expression not found for this child');
    }

    await expression.destroy();

    return {
      message: 'Expression deleted successfully',
    };
  }

  async linkVideoUrl(childId: string, expressionId: string, videoUrl: string) {
    await this.findChildByUuid(childId);

    const expression = await this.findExpressionByUuid(expressionId);

    const session = await this.expressionSessionModel.findOne({
      where: { uuid: expression.expressionSessionId },
    });

    if (!session || session.childId !== childId) {
      throw new BadRequestException('Expression not found for this child');
    }

    await expression.update({ childVideoURL: videoUrl });

    return {
      message: 'Video URL linked successfully',
    };
  }

  async getVideoUrl(childId: string, expressionId: string) {
    await this.findChildByUuid(childId);

    const expression = await this.findExpressionByUuid(expressionId);

    const session = await this.expressionSessionModel.findOne({
      where: { uuid: expression.expressionSessionId },
    });

    if (!session || session.childId !== childId) {
      throw new BadRequestException('Expression not found for this child');
    }

    if (!expression.childVideoURL) {
      throw new NotFoundException('Video URL not found for this expression');
    }

    return {
      videoUrl: expression.childVideoURL,
    };
  }

  async startSession(childId: string) {
    const child = await this.findChildByUuid(childId);

    await this.cleanupActiveSession(child.uuid);

    const session = await this.expressionSessionModel.create({
      childId: child.uuid,
      startTime: new Date(),
    });

    return {
      sessionId: session.uuid,
      message: 'Session started successfully',
      startTime: session.startTime,
    };
  }

  async endSession(childId: string, sessionId: string) {
    await this.findChildByUuid(childId);

    const session = await this.findSessionByUuid(sessionId);

    if (session.childId !== childId) {
      throw new BadRequestException('Session not found for this child');
    }

    if (session.endTime) {
      throw new BadRequestException('Session already ended');
    }

    const endTime = new Date();
    const duration = Math.floor(
      (endTime.getTime() - session.startTime.getTime()) / 1000,
    ); // 초 단위

    await session.update({
      endTime,
      duration,
    });

    return {
      sessionId: session.uuid,
      message: 'Session ended successfully',
      endTime,
    };
  }

  async updateExpression(
    expressionId: string,
    updateExpressionDto: UpdateExpressionDto,
  ) {
    await this.findExpressionByUuid(expressionId);

    await this.expressionModel.update(updateExpressionDto, {
      where: { uuid: expressionId },
    });

    return {
      message: 'Expression updated successfully',
    };
  }

  async putSessionData(
    childId: string,
    sessionId: string,
    sessionData: {
      totalScore?: number;
      childTalkLengthMin?: number;
      childTalkLengthMax?: number;
      childTalkLengthMean?: number;
      childTalkLengthMedian?: number;
      averageAccuracy?: number;
    },
  ) {
    await this.findChildByUuid(childId);

    const session = await this.findSessionByUuid(sessionId);

    if (session.childId !== childId) {
      throw new BadRequestException('Session not found for this child');
    }

    this.validateSessionData(sessionData);

    // 엔티티 필드명에 맞게 매핑
    const updateData: any = {};
    if (sessionData.totalScore !== undefined)
      updateData.totalAttempts = sessionData.totalScore;
    if (sessionData.averageAccuracy !== undefined)
      updateData.averageAccuracyScore = sessionData.averageAccuracy;
    if (sessionData.childTalkLengthMin !== undefined)
      updateData.responseLengthMin = sessionData.childTalkLengthMin;
    if (sessionData.childTalkLengthMax !== undefined)
      updateData.responseLengthMax = sessionData.childTalkLengthMax;
    if (sessionData.childTalkLengthMean !== undefined)
      updateData.responseLengthMean = sessionData.childTalkLengthMean;
    if (sessionData.childTalkLengthMedian !== undefined)
      updateData.responseLengthMedian = sessionData.childTalkLengthMedian;

    await session.update(updateData);

    return {
      sessionId: session.uuid,
      message: 'Session data updated successfully',
    };
  }

  async getExpressionDetail(childId: string, expressionId: string) {
    await this.findChildByUuid(childId);

    const expression = await this.expressionModel.findOne({
      where: { uuid: expressionId },
      include: [
        {
          model: ExpressionSession,
          where: { childId },
          attributes: ['uuid'],
        },
      ],
    });

    if (!expression) {
      throw new BadRequestException('Expression not found for this child');
    }

    return {
      expressionId: expression.uuid,
      targetSentiment: expression.targetSentiment,
      expressionAccuracyScore: expression.expressionAccuracyScore,
      timeTakenSeconds: expression.timeTakenSeconds,
      childVideoURL: expression.childVideoURL,
      accuracyScore: expression.accuracyScore,
      responseLength: expression.responseLength,
      startedAt: expression.startedAt,
      completedAt: expression.completedAt,
      createdAt: expression.createdAt,
      updatedAt: expression.updatedAt,
      sessionId: expression.expressionSession.uuid,
    };
  }

  async getSessionDetail(sessionId: string) {
    const session = await this.expressionSessionModel.findOne({
      where: { uuid: sessionId },
      include: [
        {
          model: Expression,
          attributes: [
            'uuid',
            'targetSentiment',
            'expressionAccuracyScore',
            'timeTakenSeconds',
            'childVideoURL',
            'accuracyScore',
            'responseLength',
            'startedAt',
            'completedAt',
            'createdAt',
          ],
          order: [['createdAt', 'DESC']],
        },
      ],
    });

    if (!session) {
      throw new BadRequestException('Session not found for this child');
    }

    return {
      sessionId: session.uuid,
      childId: session.childId,
      totalAttempts: session.totalAttempts,
      averageAccuracyScore: session.averageAccuracyScore,
      responseLengthMin: session.responseLengthMin,
      responseLengthMax: session.responseLengthMax,
      responseLengthMean: session.responseLengthMean,
      responseLengthMedian: session.responseLengthMedian,
      startTime: session.startTime,
      endTime: session.endTime,
      duration: session.duration,
      createdAt: session.createdAt,
      updatedAt: session.updatedAt,
      expressions: session.expressions.map((expression) => ({
        expressionId: expression.uuid,
        targetSentiment: expression.targetSentiment,
        expressionAccuracyScore: expression.expressionAccuracyScore,
        timeTakenSeconds: expression.timeTakenSeconds,
        childVideoURL: expression.childVideoURL,
        accuracyScore: expression.accuracyScore,
        responseLength: expression.responseLength,
        startedAt: expression.startedAt,
        completedAt: expression.completedAt,
        createdAt: expression.createdAt,
      })),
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

  private async findExpressionByUuid(
    expressionId: string,
  ): Promise<Expression> {
    const expression = await this.expressionModel.findOne({
      where: { uuid: expressionId },
    });
    if (!expression) {
      throw new BadRequestException('Expression not found');
    }
    return expression;
  }

  private async findSessionByUuid(
    sessionId: string,
  ): Promise<ExpressionSession> {
    const session = await this.expressionSessionModel.findOne({
      where: { uuid: sessionId },
    });
    if (!session) {
      throw new BadRequestException('Session not found');
    }
    return session;
  }

  private async findActiveSession(
    childId: string,
  ): Promise<ExpressionSession | null> {
    return await this.expressionSessionModel.findOne({
      where: {
        childId,
        endTime: null,
      },
      order: [['createdAt', 'DESC']],
    });
  }

  private async cleanupActiveSession(childId: string): Promise<void> {
    const activeSession = await this.findActiveSession(childId);
    if (activeSession) {
      await activeSession.update({
        endTime: new Date(),
      });
    }
  }

  private validateSessionData(sessionData: {
    totalScore?: number;
    childTalkLengthMin?: number;
    childTalkLengthMax?: number;
    childTalkLengthMean?: number;
    childTalkLengthMedian?: number;
    averageAccuracy?: number;
  }): void {
    if (sessionData.totalScore !== undefined && sessionData.totalScore < 0) {
      throw new BadRequestException('Total score must be non-negative');
    }

    if (
      sessionData.averageAccuracy !== undefined &&
      (sessionData.averageAccuracy < 0 || sessionData.averageAccuracy > 100)
    ) {
      throw new BadRequestException(
        'Average accuracy must be between 0 and 100',
      );
    }

    const lengthFields = [
      'childTalkLengthMin',
      'childTalkLengthMax',
      'childTalkLengthMean',
      'childTalkLengthMedian',
    ];
    for (const field of lengthFields) {
      if (sessionData[field] !== undefined && sessionData[field] < 0) {
        throw new BadRequestException(`${field} must be non-negative`);
      }
    }
  }
}
