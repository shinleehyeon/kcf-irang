import {
  Column,
  DataType,
  Model,
  PrimaryKey,
  Table,
  ForeignKey,
  BelongsTo,
  HasMany,
} from 'sequelize-typescript';
import { Group } from './groups.entity';
import { UploadFile } from '../uploads/upload-files.entity';
import { EmotionQuizAttempt } from '../training/1_cognition/attempt.entity';

@Table({
  tableName: 'childs',
  timestamps: true,
})
export class Child extends Model {
  @PrimaryKey
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
  })
  uuid: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  userId: string;

  @ForeignKey(() => Group)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  groupId: string;

  @BelongsTo(() => Group)
  group: Group;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  name: string;

  @Column({
    type: DataType.DATEONLY,
    allowNull: false,
  })
  birth: Date;

  @Column({
    type: DataType.ENUM('male', 'female', 'other'),
    allowNull: false,
  })
  gender: 'male' | 'female' | 'other';

  @Column({
    type: DataType.ENUM('active', 'paused', 'ended'),
    allowNull: false,
    defaultValue: 'active',
  })
  trainStatus: 'active' | 'paused' | 'ended';

  @Column({
    type: DataType.ENUM('1', '2', '3', 'autonomy'),
    allowNull: false,
    defaultValue: '1',
  })
  currentTrainingStage: '1' | '2' | '3' | 'autonomy';

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  lastTrainingTime: Date | null;

  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  trainingStartDate: Date;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  trainingStopDate: Date | null;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  trainingEndDate: Date | null;

  @HasMany(() => UploadFile)
  uploadFiles: UploadFile[];

  @HasMany(() => EmotionQuizAttempt)
  emotionQuizAttempts: EmotionQuizAttempt[];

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

  @Column({
    type: DataType.STRING,
    allowNull: true,
    comment: '비고 또는 추가 메모',
  })
  note: string | null;
}
