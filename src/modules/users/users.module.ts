import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Child } from 'src/shared/entities/users/child.entity';
import { Manager } from 'src/shared/entities/users/manager.entity';
import { Group } from 'src/shared/entities/users/groups.entity';

@Module({
  imports: [SequelizeModule.forFeature([Child, Manager, Group])],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
