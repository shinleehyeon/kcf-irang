import {
  Model,
  Column,
  DataType,
  PrimaryKey,
  Table,
  ForeignKey,
  BelongsTo,
} from 'sequelize-typescript';
import { ReactionSession } from './session.entity';

@Table({
  tableName: 'reaction_scenario',
  timestamps: true,
})
export class ReactionScenario extends Model {
  @PrimaryKey
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
  })
  uuid: string;

  @ForeignKey(() => ReactionSession)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  reactionSessionId: string;

  @BelongsTo(() => ReactionSession)
  reactionSession: ReactionSession;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  summary: string;

  // 이거는 str arr로 바꿀지 의논 필요
  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  voiceUrl: string;

  @Column({
    type: DataType.FLOAT,
    allowNull: true,
  })
  accuracy: number;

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
