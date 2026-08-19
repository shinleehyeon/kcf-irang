import {
  Model,
  Column,
  Table,
  DataType,
  PrimaryKey,
  ForeignKey,
  BelongsTo,
} from 'sequelize-typescript';
import { Child } from '../users/child.entity';

@Table({
  tableName: 'upload_files',
  timestamps: true,
})
export class UploadFile extends Model {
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
  uploaderId: string;

  @BelongsTo(() => Child)
  uploader: Child;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  fileUrl: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  fileName: string;

  @Column({
    type: DataType.DATE,
    allowNull: false,
    defaultValue: DataType.NOW,
  })
  createdAt: Date;
}
