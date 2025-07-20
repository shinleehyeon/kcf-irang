import {
  Column,
  DataType,
  Model,
  PrimaryKey,
  Table,
  ForeignKey,
  BelongsTo,
} from 'sequelize-typescript';
import { Sentiment } from 'src/shared/enums/sentiments.enum';
import { ExpressionSession } from './session.entity';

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

  @ForeignKey(() => ExpressionSession)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  expressionSessionId: string;

  @BelongsTo(() => ExpressionSession)
  expressionSession: ExpressionSession;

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
    type: DataType.INTEGER,
    allowNull: true,
  })
  timeTakenSeconds: number | null;

  @Column({
    type: DataType.ARRAY(DataType.STRING),
    allowNull: true,
  })
  childVideoURL: string;

  @Column({
    type: DataType.FLOAT,
    allowNull: true,
  })
  accuracyScore: number | null;

  @Column({
    type: DataType.FLOAT,
    allowNull: true,
    defaultValue: -1,
  })
  responseLength: number | null;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  startedAt: Date | null;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  completedAt: Date | null;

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
