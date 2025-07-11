import {
  Column,
  DataType,
  Model,
  PrimaryKey,
  Table,
  BeforeValidate,
  HasMany,
} from 'sequelize-typescript';

import { Child } from './child.entity';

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

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  phone: string;

  @HasMany(() => Child)
  childs: Child[];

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
