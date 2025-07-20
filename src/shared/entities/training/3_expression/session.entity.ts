import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  HasMany,
  Model,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import { Child } from '../../users/child.entity';
import { Expression } from './expression.entity';

@Table({
  tableName: 'expression_session',
  timestamps: true,
})
export class ExpressionSession extends Model {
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
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 0,
  })
  totalAttempts: number;

  @Column({
    type: DataType.FLOAT,
    allowNull: true,
  })
  averageAccuracyScore: number | null;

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
  })
  startTime: Date;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  endTime: Date;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  duration: number | null;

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

  @HasMany(() => Expression)
  expressions: Expression[];
}
