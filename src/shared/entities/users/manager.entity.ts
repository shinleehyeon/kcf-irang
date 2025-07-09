import {
  Column,
  DataType,
  Model,
  PrimaryKey,
  Table,
  ForeignKey,
  BelongsTo,
  BeforeValidate,
} from 'sequelize-typescript';
import { Group } from './groups.entity';

@Table({
  tableName: 'managers',
  timestamps: true,
})
export class Manager extends Model {
  @PrimaryKey
  @Column({
    type: DataType.UUID,
    allowNull: false,
    defaultValue: DataType.UUIDV4,
  })
  uuid: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  id: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  name: string;

  @Column({
    type: DataType.ENUM('parents', 'doctor'),
    allowNull: false,
  })
  role: 'parents' | 'doctor';

  @ForeignKey(() => Group)
  @Column({
    type: DataType.UUID,
    allowNull: true,
  })
  groupId: string | null;

  @BelongsTo(() => Group)
  group: Group;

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

  @BeforeValidate
  static checkGroupForParents(instance: Manager) {
    if (instance.role === 'parents' && !instance.groupId) {
      throw new Error('보호자 계정은 반드시 Group Id를 가져야 합니다.');
    }
  }
}
