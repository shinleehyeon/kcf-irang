import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { EmotionQuizAttempt } from 'src/shared/entities/training/1_cognition/attempt.entity';
import { EmotionQuiz } from 'src/shared/entities/training/1_cognition/quiz.entity';
import { ReactionScenario } from 'src/shared/entities/training/2_reaction/scenario.entity';
import { ReactionSession } from 'src/shared/entities/training/2_reaction/session.entity';
import { Expression } from 'src/shared/entities/training/3_expression/expression.entity';
import { ExpressionSession } from 'src/shared/entities/training/3_expression/session.entity';
import { TrainingSession } from 'src/shared/entities/training/training.entity';
import { Child } from 'src/shared/entities/users/child.entity';
import { HttpModule } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { CognitionController } from './1_cognition/cognition.controller';
import { ReactionController } from './2_reaction/reaction.controller';
import { ExpressionController } from './3_expression/expression.controller';
import { CognitionService } from './1_cognition/cognition.service';
import { ReactionService } from './2_reaction/reaction.service';
import { ExpressionService } from './3_expression/expression.service';

@Module({
  providers: [
    ConfigService,
    CognitionService,
    ReactionService,
    ExpressionService,
  ],
  imports: [
    SequelizeModule.forFeature([
      EmotionQuiz,
      EmotionQuizAttempt,
      ReactionScenario,
      ReactionSession,
      Expression,
      ExpressionSession,
      TrainingSession,
      Child,
    ]),
    HttpModule.registerAsync({
      useFactory: (configService: ConfigService) => ({
        baseURL: configService.get('AI_ENDPOINT'),
        timeout: 5000,
        maxRedirects: 5,
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [CognitionController, ReactionController, ExpressionController],
})
export class TrainingModule {}
