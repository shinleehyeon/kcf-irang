import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  UseGuards,
  Req,
} from '@nestjs/common';
import { UsersService } from '../users.service';
import { CreateChildDto } from '../dto/child/create-child.dto';
import { UpdateChildDto } from '../dto/child/update-child.dto';
import { ChildService } from './child.service';
import { ManagerGuard } from 'src/modules/auth/guards/manager.guard';
import { DoctorGuard } from 'src/modules/auth/guards/doctor.guard';
import { ApiBody, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import {
  ChildResponseDto,
  PaginatedChildResponseDto,
} from '../dto/child/child-response.dto';
import { Request } from 'express';

@Controller('users')
@UseGuards(ManagerGuard)
export class ChildController {
  constructor(
    private readonly usersService: UsersService,
    private readonly childService: ChildService,
  ) {}

  @ApiOperation({ summary: 'Create Child' })
  @ApiBody({ type: CreateChildDto })
  @ApiResponse({ status: 201, type: ChildResponseDto })
  @Post('child')
  @UseGuards(DoctorGuard)
  async createChild(@Body() createChildDto: CreateChildDto) {
    return this.childService.createChild(createChildDto);
  }

  @ApiOperation({ summary: 'Get Child by UUID' })
  @ApiParam({ name: 'uuid', type: String, required: true })
  @ApiResponse({ status: 200, type: ChildResponseDto })
  @Get('child/uuid/:uuid')
  async getChildByUUID(@Param('uuid') uuid: string, @Req() req: Request) {
    return this.childService.findChildByUUID(
      uuid,
      req.cookies.id,
      req.cookies.role,
    );
  }

  @ApiOperation({ summary: 'Get Child by ID' })
  @ApiParam({ name: 'id', type: String, required: true })
  @ApiResponse({ status: 200, type: ChildResponseDto })
  @Get('child/id/:id')
  async getChildById(@Param('id') id: string, @Req() req: Request) {
    return this.childService.findChildById(
      id,
      req.cookies.id,
      req.cookies.role,
    );
  }

  @ApiOperation({ summary: 'Get All Children' })
  @ApiParam({ name: 'page', type: Number, required: false, example: 1 })
  @ApiParam({ name: 'limit', type: Number, required: false, example: 12 })
  @ApiResponse({ status: 200, type: PaginatedChildResponseDto })
  @Get('child/all/:page/:limit')
  async getAllChilds(
    @Param('page') page: number,
    @Param('limit') limit: number,
    @Req() req: Request,
  ) {
    return this.childService.findAllChilds(
      page,
      limit,
      req.cookies.id,
      req.cookies.role,
    );
  }

  @Get('child/search/:name/:page/:limit')
  async searchChildsByName(
    @Param('name') name: string,
    @Param('page') page: number,
    @Param('limit') limit: number,
    @Req() req: Request,
  ) {
    return this.childService.searchChildsByName(
      name,
      page,
      limit,
      req.cookies.id,
      req.cookies.role,
    );
  }

  @ApiOperation({ summary: 'Update Child Info' })
  @ApiParam({ name: 'id', type: String, required: true })
  @ApiBody({ type: UpdateChildDto })
  @ApiResponse({ status: 200, type: ChildResponseDto })
  @Post('child/update/:id')
  async updateChildInfo(
    @Param('id') id: string,
    @Body() updateChildDto: UpdateChildDto,
  ) {
    return this.childService.updateChildInfo(id, updateChildDto);
  }

  @ApiOperation({ summary: 'Update Training Status' })
  @ApiParam({ name: 'id', type: String, required: true })
  @ApiParam({ name: 'status', type: String, required: true })
  @ApiResponse({
    status: 200,
    schema: {
      type: 'object',
      properties: { message: { type: 'string' } },
      example: { message: 'success' },
    },
  })
  @Post('child/update/training-status/:id/:status')
  async updateTrainingStatus(
    @Param('id') id: string,
    @Param('status') status: 'active' | 'paused' | 'ended',
  ) {
    return this.childService.updateTrainingStatus(id, status);
  }

  @ApiOperation({ summary: 'Update Training Stage' })
  @ApiParam({ name: 'id', type: String, required: true })
  @ApiParam({ name: 'stage', type: String, required: true })
  @ApiResponse({
    status: 200,
    schema: {
      type: 'object',
      properties: { message: { type: 'string' } },
      example: { message: 'success' },
    },
  })
  @Post('child/update/training-stage/:id/:stage')
  async updateTrainingStage(
    @Param('id') id: string,
    @Param('stage') stage: '1' | '2' | '3' | 'autonomy',
  ) {
    return this.childService.updateTrainingStage(id, stage);
  }

  @ApiOperation({ summary: 'Link Parent and Child' })
  @ApiParam({ name: 'childId', type: String, required: true })
  @ApiParam({ name: 'parentId', type: String, required: true })
  @ApiResponse({
    status: 200,
    schema: {
      type: 'object',
      properties: { message: { type: 'string' } },
      example: { message: 'success' },
    },
  })
  @Post('child/link-parent/:childId/:parentId')
  async linkParentAndChild(
    @Param('childId') childId: string,
    @Param('parentId') parentId: string,
  ) {
    return this.usersService.linkParentAndChild(childId, parentId);
  }

  @ApiOperation({ summary: 'Unlink Parent and Child' })
  @ApiParam({ name: 'childId', type: String, required: true })
  @ApiResponse({
    status: 200,
    schema: {
      type: 'object',
      properties: { message: { type: 'string' } },
      example: { message: 'success' },
    },
  })
  @Post('child/unlink-parent/:childId')
  async unlinkParentAndChild(@Param('childId') childId: string) {
    return this.usersService.unlinkParentAndChild(childId);
  }

  @ApiOperation({ summary: 'Delete Child' })
  @ApiParam({ name: 'id', type: String, required: true })
  @ApiResponse({
    status: 200,
    schema: {
      type: 'object',
      properties: { message: { type: 'string' } },
      example: { message: 'success' },
    },
  })
  @Delete('child/:id')
  async deleteChild(@Param('id') id: string) {
    return this.childService.deleteChild(id);
  }
}
