import {
  Column,
  DataType,
  Model,
  PrimaryKey,
  Table,
  ForeignKey,
  BelongsTo,
} from 'sequelize-typescript';
import { EmotionQuizAttempt } from './attempt.entity';

@Table({
  tableName: 'emotion_quiz',
  timestamps: true,
})
export class EmotionQuiz extends Model {
  @PrimaryKey
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
  })
  uuid: string;

  @ForeignKey(() => EmotionQuizAttempt)
  @Column({
    type: DataType.UUID,
    allowNull: true,
  })
  attemptId: string;

  @BelongsTo(() => EmotionQuizAttempt)
  attempt: EmotionQuizAttempt;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  quizImageUrl: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  title: string;

  @Column({
    type: DataType.JSON,
    allowNull: false,
  })
  options: string[];

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  correctIndex: number;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  selectedOption: string;

  @Column({
    type: DataType.BOOLEAN,
    allowNull: true,
  })
  isCorrect: boolean;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  timeTakenSeconds: number;

  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  loadedAt: Date;

  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  answeredAt: Date;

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
