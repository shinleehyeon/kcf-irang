import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { EmotionQuizAttempt } from 'src/shared/entities/training/1_cognition/attempt.entity';
import { EmotionQuiz } from 'src/shared/entities/training/1_cognition/quiz.entity';
import { ReactionScenario } from 'src/shared/entities/training/2_reaction/scenario.entity';
import { ReactionSession } from 'src/shared/entities/training/2_reaction/session.entity';
import { Expression } from 'src/shared/entities/training/3_expression/expression.entity';
import { TrainingSession } from 'src/shared/entities/training/training.entity';

@Module({
  imports: [
    SequelizeModule.forFeature([
      EmotionQuiz,
      EmotionQuizAttempt,
      ReactionScenario,
      ReactionSession,
      Expression,
      TrainingSession,
    ]),
  ],
  controllers: [],
})
export class TrainingModule {}
