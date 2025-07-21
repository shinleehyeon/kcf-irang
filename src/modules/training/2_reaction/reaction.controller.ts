import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiOkResponse,
} from '@nestjs/swagger';
import { ReactionService } from './reaction.service';
import {
  CreateScenarioDto,
  CreateScenarioResponseDto,
} from './dto/create-scenario.dto';
import {
  GetScenariosResponseDto,
  DeleteScenarioDto,
  LinkVoiceUrlDto,
  GetVoiceUrlResponseDto,
} from './dto/scenario.dto';
import {
  StartSessionDto,
  StartSessionResponseDto,
  EndSessionDto,
  EndSessionResponseDto,
  PutSessionDataDto,
  PutSessionDataResponseDto,
} from './dto/session.dto';
import {
  DeleteScenarioResponseDto,
  LinkVoiceUrlResponseDto,
} from './dto/common.dto';

@ApiTags('2 - Reaction')
@Controller('training/reaction')
export class ReactionController {
  constructor(private readonly reactionService: ReactionService) {}

  @Post('scenarios')
  @ApiOperation({ summary: '반응 훈련 시나리오 생성' })
  @ApiOkResponse({ type: CreateScenarioResponseDto })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async createScenario(
    @Body() createScenarioDto: CreateScenarioDto,
  ): Promise<CreateScenarioResponseDto> {
    return this.reactionService.createScenario(
      createScenarioDto.childId,
      createScenarioDto.summary,
    );
  }

  @Get('scenarios/:childId')
  @ApiOperation({ summary: '반응 훈련 시나리오 목록 조회' })
  @ApiParam({
    name: 'childId',
    description: '아동 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiOkResponse({ type: GetScenariosResponseDto })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async getScenarios(
    @Param('childId') childId: string,
  ): Promise<GetScenariosResponseDto> {
    return this.reactionService.getScenarios(childId);
  }

  @Delete('scenarios/:scenarioId')
  @ApiOperation({ summary: '반응 훈련 시나리오 삭제' })
  @ApiParam({
    name: 'scenarioId',
    description: '시나리오 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiOkResponse({ type: DeleteScenarioResponseDto })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async deleteScenario(
    @Param('scenarioId') scenarioId: string,
    @Body() deleteScenarioDto: DeleteScenarioDto,
  ): Promise<DeleteScenarioResponseDto> {
    return this.reactionService.deleteScenario(
      deleteScenarioDto.childId,
      scenarioId,
    );
  }

  @Post('scenarios/:scenarioId/voice')
  @ApiOperation({ summary: '시나리오에 음성 URL 연결' })
  @ApiParam({
    name: 'scenarioId',
    description: '시나리오 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiOkResponse({ type: LinkVoiceUrlResponseDto })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async linkVoiceUrl(
    @Param('scenarioId') scenarioId: string,
    @Body() linkVoiceUrlDto: LinkVoiceUrlDto,
  ): Promise<LinkVoiceUrlResponseDto> {
    return this.reactionService.linkVoiceUrl(
      linkVoiceUrlDto.childId,
      scenarioId,
      linkVoiceUrlDto.voiceUrl,
    );
  }

  @Get('scenarios/:scenarioId/voice/:childId')
  @ApiOperation({ summary: '시나리오 음성 URL 조회' })
  @ApiParam({
    name: 'scenarioId',
    description: '시나리오 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiParam({
    name: 'childId',
    description: '아동 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiOkResponse({ type: GetVoiceUrlResponseDto })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async getVoiceUrl(
    @Param('scenarioId') scenarioId: string,
    @Param('childId') childId: string,
  ): Promise<GetVoiceUrlResponseDto> {
    return this.reactionService.getVoiceUrl(childId, scenarioId);
  }

  @Post('sessions')
  @ApiOperation({ summary: '반응 훈련 세션 시작' })
  @ApiOkResponse({ type: StartSessionResponseDto })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async startSession(
    @Body() startSessionDto: StartSessionDto,
  ): Promise<StartSessionResponseDto> {
    return this.reactionService.startSession(startSessionDto.childId);
  }

  @Post('sessions/:sessionId/end')
  @ApiOperation({ summary: '반응 훈련 세션 종료' })
  @ApiParam({
    name: 'sessionId',
    description: '세션 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiOkResponse({ type: EndSessionResponseDto })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async endSession(
    @Param('sessionId') sessionId: string,
    @Body() endSessionDto: EndSessionDto,
  ): Promise<EndSessionResponseDto> {
    return this.reactionService.endSession(endSessionDto.childId, sessionId);
  }

  @Post('sessions/:sessionId/data')
  @ApiOperation({ summary: '반응 훈련 세션 데이터 업데이트' })
  @ApiParam({
    name: 'sessionId',
    description: '세션 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiOkResponse({ type: PutSessionDataResponseDto })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async putSessionData(
    @Param('sessionId') sessionId: string,
    @Body() putSessionDataDto: PutSessionDataDto,
  ): Promise<PutSessionDataResponseDto> {
    const { childId, ...sessionData } = putSessionDataDto;
    return this.reactionService.putSessionData(childId, sessionId, sessionData);
  }
}
