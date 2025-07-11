import { Controller, Get, Post, Body, Param, Delete, UseGuards } from '@nestjs/common';
import { UsersService } from '../users.service';
import { CreateChildDto } from '../dto/child/create-child.dto';
import { UpdateChildDto } from '../dto/child/update-child.dto';
import { ChildService } from './child.service';

@Controller('users')
export class ChildController {
  constructor(
    private readonly usersService: UsersService,
    private readonly childService: ChildService,
  ) {}

  @Post('child')
  async createChild(@Body() createChildDto: CreateChildDto) {
    return this.childService.createChild(createChildDto);
  }

  @Get('child/uuid/:uuid')
  async getChildByUUID(@Param('uuid') uuid: string) {
    return this.childService.findChildByUUID(uuid);
  }

  @Get('child/id/:id')
  async getChildById(@Param('id') id: string) {
    return this.childService.findChildById(id);
  }

  @Get('child/all/:page/:limit')
  async getAllChilds(
    @Param('page') page: number,
    @Param('limit') limit: number,
  ) {
    return this.childService.findAllChilds(page, limit);
  }

  @Get('child/search/:name/:page/:limit')
  async searchChildsByName(
    @Param('name') name: string,
    @Param('page') page: number,
    @Param('limit') limit: number,
  ) {
    return this.childService.searchChildsByName(name, page, limit);
  }

  @Post('child/update/:id')
  async updateChildInfo(
    @Param('id') id: string,
    @Body() updateChildDto: UpdateChildDto,
  ) {
    return this.childService.updateChildInfo(id, updateChildDto);
  }

  @Post('child/update/training-status/:id/:status')
  async updateTrainingStatus(
    @Param('id') id: string,
    @Param('status') status: 'active' | 'paused' | 'ended',
  ) {
    return this.childService.updateTrainingStatus(id, status);
  }

  @Post('child/update/training-stage/:id/:stage')
  async updateTrainingStage(
    @Param('id') id: string,
    @Param('stage') stage: '1' | '2' | '3' | 'autonomy',
  ) {
    return this.childService.updateTrainingStage(id, stage);
  }

  @Post('child/link-parent/:childId/:parentId')
  async linkParentAndChild(
    @Param('childId') childId: string,
    @Param('parentId') parentId: string,
  ) {
    return this.usersService.linkParentAndChild(childId, parentId);
  }

  @Post('child/unlink-parent/:childId')
  async unlinkParentAndChild(@Param('childId') childId: string) {
    return this.usersService.unlinkParentAndChild(childId);
  }

  @Delete('child/:id')
  async deleteChild(@Param('id') id: string) {
    return this.childService.deleteChild(id);
  }
}
