import { Model, Column, DataType, PrimaryKey, Table } from 'sequelize-typescript';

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

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  name: string;
}