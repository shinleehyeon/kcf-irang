import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Put,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiOkResponse,
  ApiBody,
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
  GetScenarioDetailResponseDto,
  UpdateScenarioAccuracyDto,
  UpdateScenarioAccuracyResponseDto,
} from './dto/scenario.dto';
import {
  StartReactionSessionDto,
  StartSessionResponseDto,
  EndReactionSessionDto,
  EndSessionResponseDto,
  PutReactionSessionDataDto,
  PutSessionDataResponseDto,
  GetSessionDetailResponseDto,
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

  @Get('scenarios/:childUuid')
  @ApiOperation({ summary: '반응 훈련 시나리오 목록 조회' })
  @ApiParam({
    name: 'childUuid',
    description: '아동 UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiOkResponse({ type: GetScenariosResponseDto })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async getScenarios(
    @Param('childUuid') childUuid: string,
  ): Promise<GetScenariosResponseDto> {
    return this.reactionService.getScenarios(childUuid);
  }

  @Get('scenarios/:childUuid/:scenarioId')
  @ApiOperation({ summary: '반응 훈련 시나리오 상세 조회' })
  @ApiParam({
    name: 'childUuid',
    description: '아동 UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiParam({
    name: 'scenarioId',
    description: '시나리오 UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiOkResponse({ type: GetScenarioDetailResponseDto })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async getScenarioDetail(
    @Param('childUuid') childUuid: string,
    @Param('scenarioId') scenarioId: string,
  ): Promise<GetScenarioDetailResponseDto> {
    return this.reactionService.getScenarioDetail(childUuid, scenarioId);
  }

  @Delete('scenarios')
  @ApiOperation({ summary: '반응 훈련 시나리오 삭제' })
  @ApiBody({ type: DeleteScenarioDto })
  @ApiOkResponse({ type: DeleteScenarioResponseDto })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async deleteScenario(
    @Body() deleteScenarioDto: DeleteScenarioDto,
  ): Promise<DeleteScenarioResponseDto> {
    return this.reactionService.deleteScenario(
      deleteScenarioDto.childUuid,
      deleteScenarioDto.scenarioUuid,
    );
  }

  @Post('scenarios/voice')
  @ApiOperation({ summary: '시나리오에 음성 URL 연결' })
  @ApiBody({ type: LinkVoiceUrlDto })
  @ApiOkResponse({ type: LinkVoiceUrlResponseDto })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async linkVoiceUrl(
    @Body() linkVoiceUrlDto: LinkVoiceUrlDto,
  ): Promise<LinkVoiceUrlResponseDto> {
    return this.reactionService.linkVoiceUrl(
      linkVoiceUrlDto.childUuid,
      linkVoiceUrlDto.scenarioUuid,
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

  @Post('sessions/start')
  @ApiOperation({ summary: '반응 훈련 세션 시작' })
  @ApiBody({ type: StartReactionSessionDto })
  @ApiOkResponse({ type: StartSessionResponseDto })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async startSession(startSessionDto: any): Promise<StartSessionResponseDto> {
    return this.reactionService.startSession(startSessionDto.childUuid);
  }

  @Post('sessions/end')
  @ApiOperation({ summary: '반응 훈련 세션 종료' })
  @ApiBody({ type: EndReactionSessionDto })
  @ApiOkResponse({ type: EndSessionResponseDto })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async endSession(
    @Body() endSessionDto: EndReactionSessionDto,
  ): Promise<EndSessionResponseDto> {
    return this.reactionService.endSession(
      endSessionDto.childUuid,
      endSessionDto.sessionUuid,
    );
  }

  @Put('scenarios/accuracy')
  @ApiOperation({ summary: '반응 훈련 시나리오 정확도 업데이트' })
  @ApiBody({ type: UpdateScenarioAccuracyDto })
  @ApiOkResponse({ type: UpdateScenarioAccuracyResponseDto })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async updateScenarioAccuracy(
    @Body() updateScenarioAccuracyDto: UpdateScenarioAccuracyDto,
  ): Promise<UpdateScenarioAccuracyResponseDto> {
    return this.reactionService.updateScenarioAccuracy(
      updateScenarioAccuracyDto.scenarioUuid,
      updateScenarioAccuracyDto.accuracy,
    );
  }

  @Put('sessions/data')
  @ApiOperation({ summary: '반응 훈련 세션 데이터 업데이트' })
  @ApiBody({ type: PutReactionSessionDataDto })
  @ApiOkResponse({ type: PutSessionDataResponseDto })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async putSessionData(
    @Body() putSessionDataDto: PutReactionSessionDataDto,
  ): Promise<PutSessionDataResponseDto> {
    const { childUuid, sessionUuid, ...sessionData } = putSessionDataDto;
    return this.reactionService.putSessionData(
      childUuid,
      sessionUuid,
      sessionData,
    );
  }

  @Get('sessions/:sessionId')
  @ApiOperation({ summary: '반응 훈련 세션 상세 조회' })
  @ApiParam({
    name: 'sessionId',
    description: '세션 UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiOkResponse({ type: GetSessionDetailResponseDto })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async getSessionDetail(
    @Param('sessionId') sessionId: string,
  ): Promise<GetSessionDetailResponseDto> {
    return this.reactionService.getSessionDetail(sessionId);
  }
}
