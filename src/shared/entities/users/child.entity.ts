import {
  Column,
  DataType,
  Model,
  PrimaryKey,
  Table,
  HasMany,
  ForeignKey,
  BelongsTo,
} from 'sequelize-typescript';
import { UploadFile } from '../uploads/upload-files.entity';
import { Manager } from './manager.entity';

@Table({
  tableName: 'childs',
  timestamps: true,
  defaultScope: {
    attributes: {
      exclude: ['uploadFiles'],
    },
  },
})
export class Child extends Model {
  @PrimaryKey
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
  })
  uuid: string;

  @ForeignKey(() => Manager)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  parentId: string;

  @BelongsTo(() => Manager)
  parent: Manager;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  userId: string;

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
    type: DataType.STRING,
    allowNull: true,
  })
  address: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  diagnosis: string;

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
  trainingPauseDate: Date | null;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  trainingResumeDate: Date | null;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  trainingEndDate: Date | null;

  @HasMany(() => UploadFile)
  uploadFiles: UploadFile[];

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
