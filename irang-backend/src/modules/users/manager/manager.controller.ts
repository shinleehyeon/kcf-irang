import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  UseGuards,
  Put,
} from '@nestjs/common';
import { CreateManagerDto } from '../dto/manager/create-manager.dto';
import { ManagerService } from './manager.service';
import { DoctorGuard } from 'src/modules/auth/guards/doctor.guard';
import { ApiBody, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import {
  ManagerResponseDto,
  PaginatedManagerResponseDto,
} from '../dto/manager/manager-response.dto';
import { UpdateManagerDto } from '../dto/manager/update-manager.dto';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('[Dashboard] Managers')
@Controller('users')
// @UseGuards(DoctorGuard)
export class ManagerController {
  constructor(private readonly managerService: ManagerService) {}

  @ApiOperation({ summary: 'Create Manager' })
  @ApiBody({ type: CreateManagerDto })
  @ApiResponse({ status: 201, type: ManagerResponseDto })
  @Post('manager')
  async createManager(@Body() createManagerDto: CreateManagerDto) {
    return this.managerService.createManager(createManagerDto);
  }

  @ApiOperation({ summary: 'Get Manager by UUID' })
  @ApiParam({ name: 'uuid', type: String, required: true })
  @ApiResponse({ status: 200, type: ManagerResponseDto })
  @Get('manager/uuid/:uuid')
  async getManagerByUUID(@Param('uuid') uuid: string) {
    return this.managerService.findManagerByUUID(uuid);
  }

  @ApiOperation({ summary: 'Get Manager by ID' })
  @ApiParam({ name: 'id', type: String, required: true })
  @ApiResponse({ status: 200, type: ManagerResponseDto })
  @Get('manager/id/:id')
  async getManagerById(@Param('id') id: string) {
    return this.managerService.findManagerById(id);
  }

  @ApiOperation({ summary: 'Get All Parents' })
  @ApiParam({ name: 'page', type: Number, required: false, example: 1 })
  @ApiParam({ name: 'limit', type: Number, required: false, example: 12 })
  @ApiResponse({ status: 200, type: PaginatedManagerResponseDto })
  @Get('parent/all/:page/:limit')
  async getAllParents(
    @Param('page') page: number = 1,
    @Param('limit') limit: number = 12,
  ) {
    return this.managerService.findAllParents(page, limit);
  }

  @ApiOperation({ summary: 'Search Parents by Name' })
  @ApiParam({ name: 'name', type: String, required: true })
  @ApiParam({ name: 'page', type: Number, required: false, example: 1 })
  @ApiParam({ name: 'limit', type: Number, required: false, example: 12 })
  @ApiResponse({ status: 200, type: PaginatedManagerResponseDto })
  @Get('parent/search/:name/:page/:limit')
  async searchParentsByName(
    @Param('name') name: string,
    @Param('page') page: number = 1,
    @Param('limit') limit: number = 12,
  ) {
    return this.managerService.searchParentsByName(name, page, limit);
  }

  @ApiOperation({ summary: 'Update Manager Info' })
  @ApiParam({ name: 'uuid', type: String, required: true })
  @ApiBody({ type: UpdateManagerDto })
  @ApiResponse({
    status: 200,
    schema: {
      type: 'object',
      properties: { message: { type: 'string' } },
      example: { message: 'success' },
    },
  })
  @Put('manager/:uuid')
  async updateManagerInfo(
    @Param('uuid') uuid: string,
    @Body() updateManagerDto: UpdateManagerDto,
  ) {
    return this.managerService.updateManagerInfo(uuid, updateManagerDto);
  }

  @ApiOperation({ summary: 'Delete Manager' })
  @ApiParam({ name: 'uuid', type: String, required: true })
  @ApiResponse({
    status: 200,
    schema: {
      type: 'object',
      properties: { message: { type: 'string' } },
      example: { message: 'success' },
    },
  })
  @Delete('manager/:uuid')
  async deleteManager(@Param('uuid') uuid: string) {
    return this.managerService.deleteManager(uuid);
  }
}
