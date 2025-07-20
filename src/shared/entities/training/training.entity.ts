import {
  Model,
  Table,
  Column,
  DataType,
  PrimaryKey,
  ForeignKey,
  BelongsTo,
  HasOne,
  HasMany,
} from 'sequelize-typescript';
import { Child } from '../users/child.entity';
import { EmotionQuizAttempt } from './1_cognition/attempt.entity';
import { ReactionSession } from './2_reaction/session.entity';
import { Expression } from './3_expression/expression.entity';

@Table({
  tableName: 'training_session',
  timestamps: true,
})
export class TrainingSession extends Model {
  @PrimaryKey
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
  })
  uuid: string;

  @ForeignKey(() => Child)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  childId: string;

  @BelongsTo(() => Child)
  child: Child;

  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  startTime: Date;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  endTime: Date | null;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  stageNumber: number;

  @Column({
    type: DataType.ENUM('cognition', 'reaction', 'expression'),
    allowNull: false,
  })
  sessionType: 'cognition' | 'reaction' | 'expression';

  // @HasOne(() => EmotionQuizAttempt)
  // cognitionQuizAttempt: EmotionQuizAttempt | null;

  // @HasOne(() => ReactionSession)
  // reactionSession: ReactionSession | null;

  // @HasMany(() => Expression)
  // expressionSessions: Expression[] | null;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: -1,
  })
  score: number; // percentage 형태로 표시할 예정

  @Column({
    type: DataType.DATE,
    allowNull: false,
    defaultValue: DataType.NOW,
  })
  createdAt: Date;

  @Column({
    type: DataType.DATE,
    allowNull: false,
    defaultValue: DataType.NOW,
  })
  updatedAt: Date;
}
