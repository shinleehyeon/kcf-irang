import { Model, Table } from "sequelize-typescript";
import { Column, DataType, PrimaryKey } from "sequelize-typescript";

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

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  name: string;
}