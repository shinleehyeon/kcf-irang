import {
  Column,
  DataType,
  Model,
  PrimaryKey,
  Table,
  ForeignKey,
  BelongsTo,
} from 'sequelize-typescript';
import { Child } from '../../users/child.entity';
import { TrainingSession } from '../training.entity';
import { Sentiment } from 'src/shared/enums/sentiments.enum';

@Table({
  tableName: 'expression',
  timestamps: true,
})
export class Expression extends Model {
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

  @ForeignKey(() => TrainingSession)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  trainingSessionId: string;

  @BelongsTo(() => TrainingSession)
  trainingSession: TrainingSession;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  targetSentiment: Sentiment;

  @Column({
    type: DataType.FLOAT,
    allowNull: true,
  })
  expressionAccuracyScore: number | null;

  @Column({
    type: DataType.ARRAY(DataType.STRING),
    allowNull: true,
  })
  childVideoURL: string[] | null;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  responseLengthMin: number | null;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  responseLengthMax: number | null;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  responseLengthMean: number | null;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  responseLengthMedian: number | null;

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
