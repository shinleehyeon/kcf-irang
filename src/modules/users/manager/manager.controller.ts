import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { CreateManagerDto } from '../dto/manager/create-manager.dto';
import { ManagerService } from './manager.service';

@Controller('users')
export class ManagerController {
  constructor(private readonly managerService: ManagerService) {}

  @Post('manager')
  async createManager(@Body() createManagerDto: CreateManagerDto) {
    return this.managerService.createManager(createManagerDto);
  }

  @Get('manager/uuid/:uuid')
  async getManagerByUUID(@Param('uuid') uuid: string) {
    return this.managerService.findManagerByUUID(uuid);
  }

  @Get('manager/id/:id')
  async getManagerById(@Param('id') id: string) {
    return this.managerService.findManagerById(id);
  }

  @Get('parent/all/:page/:limit')
  async getAllParents(
    @Param('page') page: number,
    @Param('limit') limit: number,
  ) {
    return this.managerService.findAllParents(page, limit);
  }

  @Get('parent/search/:name/:page/:limit')
  async searchParentsByName(
    @Param('name') name: string,
    @Param('page') page: number,
    @Param('limit') limit: number,
  ) {
    return this.managerService.searchParentsByName(name, page, limit);
  }

  @Delete('manager/:id')
  async deleteManager(@Param('id') id: string) {
    return this.managerService.deleteManager(id);
  }
}
