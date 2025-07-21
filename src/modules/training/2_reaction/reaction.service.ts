import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ReactionScenario } from 'src/shared/entities/training/2_reaction/scenario.entity';
import { InjectModel } from '@nestjs/sequelize';
import { ReactionSession } from 'src/shared/entities/training/2_reaction/session.entity';
import { Child } from 'src/shared/entities/users/child.entity';

@Injectable()
export class ReactionService {
  constructor(
    private readonly configService: ConfigService,
    @InjectModel(ReactionScenario)
    private readonly reactionScenarioModel: typeof ReactionScenario,
    @InjectModel(ReactionSession)
    private readonly reactionSessionModel: typeof ReactionSession,
    @InjectModel(Child)
    private readonly childModel: typeof Child,
  ) {}

  async createScenario(childId: string, summary: string) {
    const child = await this.findChildByUuid(childId);

    let session = await this.findActiveSession(child.uuid);
    if (!session) {
      session = await this.reactionSessionModel.create({
        childId: child.uuid,
        startTime: new Date(),
      });
    }

    const scenario = await this.reactionScenarioModel.create({
      reactionSessionId: session.uuid,
      summary,
    });

    return {
      scenarioId: scenario.uuid,
      message: 'Scenario created successfully',
    };
  }

  async getScenarios(childUuid: string) {
    await this.findChildByUuid(childUuid);

    const scenarios = await this.reactionScenarioModel.findAll({
      include: [
        {
          model: ReactionSession,
          where: { childId: childUuid },
          attributes: [],
        },
      ],
      order: [['createdAt', 'DESC']],
    });

    return {
      scenarios: scenarios.map((scenario) => ({
        scenarioId: scenario.uuid,
        summary: scenario.summary,
        voiceUrl: scenario.voiceUrl,
        accuracy: scenario.accuracy,
        createdAt: scenario.createdAt,
      })),
    };
  }

  async deleteScenario(childId: string, scenarioId: string) {
    await this.findChildByUuid(childId);

    const scenario = await this.findScenarioByUuid(scenarioId);

    const session = await this.reactionSessionModel.findOne({
      where: { uuid: scenario.reactionSessionId },
    });

    if (!session || session.childId !== childId) {
      throw new BadRequestException('Scenario not found for this child');
    }

    await scenario.destroy();

    return {
      message: 'Scenario deleted successfully',
    };
  }

  async linkVoiceUrl(childId: string, scenarioId: string, voiceUrl: string) {
    await this.findChildByUuid(childId);

    const scenario = await this.findScenarioByUuid(scenarioId);

    const session = await this.reactionSessionModel.findOne({
      where: { uuid: scenario.reactionSessionId },
    });

    if (!session || session.childId !== childId) {
      throw new BadRequestException('Scenario not found for this child');
    }

    await scenario.update({ voiceUrl });

    return {
      message: 'Voice URL linked successfully',
    };
  }

  async getVoiceUrl(childId: string, scenarioId: string) {
    await this.findChildByUuid(childId);

    const scenario = await this.findScenarioByUuid(scenarioId);

    const session = await this.reactionSessionModel.findOne({
      where: { uuid: scenario.reactionSessionId },
    });

    if (!session || session.childId !== childId) {
      throw new BadRequestException('Scenario not found for this child');
    }

    if (!scenario.voiceUrl) {
      throw new NotFoundException('Voice URL not found for this scenario');
    }

    return {
      voiceUrl: scenario.voiceUrl,
    };
  }

  async startSession(childId: string) {
    const child = await this.findChildByUuid(childId);

    await this.cleanupActiveSession(child.uuid);

    const session = await this.reactionSessionModel.create({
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

    await session.update({
      endTime: new Date(),
    });

    return {
      sessionId: session.uuid,
      message: 'Session ended successfully',
      endTime: session.endTime,
    };
  }

  async updateScenarioAccuracy(scenarioId: string, accuracy: number) {
    await this.findScenarioByUuid(scenarioId);

    await this.reactionScenarioModel.update(
      { accuracy },
      { where: { uuid: scenarioId } },
    );

    return {
      message: 'Scenario accuracy updated successfully',
    };
  }

  async putSessionData(
    childId: string,
    sessionId: string,
    sessionData: {
      totalScore?: number;
      totalQuestions?: number;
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

    await session.update(sessionData);

    return {
      sessionId: session.uuid,
      message: 'Session data updated successfully',
    };
  }

  async getScenarioDetail(childId: string, scenarioId: string) {
    await this.findChildByUuid(childId);

    const scenario = await this.reactionScenarioModel.findOne({
      where: { uuid: scenarioId },
      include: [
        {
          model: ReactionSession,
          where: { childId },
          attributes: ['uuid'],
        },
      ],
    });

    if (!scenario) {
      throw new BadRequestException('Scenario not found for this child');
    }

    return {
      scenarioId: scenario.uuid,
      summary: scenario.summary,
      voiceUrl: scenario.voiceUrl,
      accuracy: scenario.accuracy,
      createdAt: scenario.createdAt,
      updatedAt: scenario.updatedAt,
      sessionId: scenario.reactionSession.uuid,
    };
  }

  async getSessionDetail(sessionId: string) {
    const session = await this.reactionSessionModel.findOne({
      where: { uuid: sessionId },
      include: [
        {
          model: ReactionScenario,
          attributes: ['uuid', 'summary', 'voiceUrl', 'accuracy', 'createdAt'],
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
      totalScore: session.totalScore,
      totalQuestions: session.totalQuestions,
      childTalkLengthMin: session.childTalkLengthMin,
      childTalkLengthMax: session.childTalkLengthMax,
      childTalkLengthMean: session.childTalkLengthMean,
      childTalkLengthMedian: session.childTalkLengthMedian,
      averageAccuracy: session.averageAccuracy,
      startTime: session.startTime,
      endTime: session.endTime,
      createdAt: session.createdAt,
      updatedAt: session.updatedAt,
      scenarios: session.scenarios.map((scenario) => ({
        scenarioId: scenario.uuid,
        summary: scenario.summary,
        voiceUrl: scenario.voiceUrl,
        accuracy: scenario.accuracy,
        createdAt: scenario.createdAt,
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

  private async findScenarioByUuid(
    scenarioId: string,
  ): Promise<ReactionScenario> {
    const scenario = await this.reactionScenarioModel.findOne({
      where: { uuid: scenarioId },
    });
    if (!scenario) {
      throw new BadRequestException('Scenario not found');
    }
    return scenario;
  }

  private async findSessionByUuid(sessionId: string): Promise<ReactionSession> {
    const session = await this.reactionSessionModel.findOne({
      where: { uuid: sessionId },
    });
    if (!session) {
      throw new BadRequestException('Session not found');
    }
    return session;
  }

  private async findActiveSession(
    childId: string,
  ): Promise<ReactionSession | null> {
    return await this.reactionSessionModel.findOne({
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
    totalQuestions?: number;
    childTalkLengthMin?: number;
    childTalkLengthMax?: number;
    childTalkLengthMean?: number;
    childTalkLengthMedian?: number;
    averageAccuracy?: number;
  }): void {
    if (
      sessionData.totalScore !== undefined &&
      (sessionData.totalScore < 0 || sessionData.totalScore > 100)
    ) {
      throw new BadRequestException('Total score must be between 0 and 100');
    }

    if (
      sessionData.totalQuestions !== undefined &&
      sessionData.totalQuestions < 0
    ) {
      throw new BadRequestException('Total questions must be non-negative');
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
