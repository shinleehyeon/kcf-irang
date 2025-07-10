import {
  BelongsTo,
  ForeignKey,
  HasMany,
  Model,
  Table,
} from 'sequelize-typescript';
import { Column, DataType, PrimaryKey } from 'sequelize-typescript';
import { TrainingSession } from '../training.entity';
import { ReactionScenario } from './scenario.entity';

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
  voiceUrl: string;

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
