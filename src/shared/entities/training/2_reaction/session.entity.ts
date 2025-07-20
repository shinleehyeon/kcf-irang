import {
  BelongsTo,
  ForeignKey,
  HasMany,
  Model,
  Table,
} from 'sequelize-typescript';
import { Column, DataType, PrimaryKey } from 'sequelize-typescript';
import { ReactionScenario } from './scenario.entity';
import { Child } from '../../users/child.entity';

@Table({
  tableName: 'reaction_session',
  timestamps: true,
})
export class ReactionSession extends Model {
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
  totalScore: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 0,
  })
  totalQuestions: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  childTalkLengthMin: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  childTalkLengthMax: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  childTalkLengthMean: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: true,
  })
  childTalkLengthMedian: number;

  @Column({
    type: DataType.FLOAT,
    allowNull: true,
  })
  averageAccuracy: number;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  startTime: Date;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  endTime: Date;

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

  @HasMany(() => ReactionScenario)
  scenarios: ReactionScenario[];
}
