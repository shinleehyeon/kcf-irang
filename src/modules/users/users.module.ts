import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { Child } from 'src/shared/entities/users/child.entity';
import { Manager } from 'src/shared/entities/users/manager.entity';
import { ChildService } from './child/child.service';
import { ManagerService } from './manager/manager.service';
import { ChildController } from './child/child.controller';
import { ManagerController } from './manager/manager.controller';

@Module({
  imports: [SequelizeModule.forFeature([Child, Manager])],
  controllers: [ChildController, ManagerController],
  providers: [UsersService, ChildService, ManagerService],
  exports: [UsersService, ChildService, ManagerService],
})
export class UsersModule {}
