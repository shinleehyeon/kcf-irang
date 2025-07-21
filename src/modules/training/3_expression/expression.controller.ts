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
import { ExpressionService } from './expression.service';
import {
  CreateExpressionDto,
  CreateExpressionResponseDto,
} from './dto/create-expression.dto';
import {
  GetExpressionsResponseDto,
  DeleteExpressionDto,
  LinkVideoUrlDto,
  GetVideoUrlResponseDto,
  GetExpressionDetailResponseDto,
  UpdateExpressionDto,
  UpdateExpressionResponseDto,
} from './dto/expression.dto';
import {
  StartSessionDto,
  StartSessionResponseDto,
  EndSessionDto,
  EndSessionResponseDto,
  PutSessionDataDto,
  PutSessionDataResponseDto,
  GetSessionDetailResponseDto,
} from './dto/session.dto';
import {
  DeleteExpressionResponseDto,
  LinkVideoUrlResponseDto,
} from './dto/common.dto';

@ApiTags('3 - Expression')
@Controller('training/expression')
export class ExpressionController {
  constructor(private readonly expressionService: ExpressionService) {}

  @Post('expressions')
  @ApiOperation({ summary: '표현 훈련 생성' })
  @ApiOkResponse({ type: CreateExpressionResponseDto })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async createExpression(
    @Body() createExpressionDto: CreateExpressionDto,
  ): Promise<CreateExpressionResponseDto> {
    return this.expressionService.createExpression(
      createExpressionDto.childId,
      createExpressionDto.targetSentiment,
    );
  }

  @Get('expressions/:childId')
  @ApiOperation({ summary: '표현 훈련 목록 조회' })
  @ApiParam({
    name: 'childId',
    description: '아동 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiOkResponse({ type: GetExpressionsResponseDto })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async getExpressions(
    @Param('childId') childId: string,
  ): Promise<GetExpressionsResponseDto> {
    return this.expressionService.getExpressions(childId);
  }

  @Get('expressions/:childId/:expressionId')
  @ApiOperation({ summary: '표현 훈련 상세 조회' })
  @ApiParam({
    name: 'childId',
    description: '아동 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiParam({
    name: 'expressionId',
    description: '표현 UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiOkResponse({ type: GetExpressionDetailResponseDto })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async getExpressionDetail(
    @Param('childId') childId: string,
    @Param('expressionId') expressionId: string,
  ): Promise<GetExpressionDetailResponseDto> {
    return this.expressionService.getExpressionDetail(childId, expressionId);
  }

  @Put('expressions')
  @ApiOperation({ summary: '표현 훈련 데이터 업데이트' })
  @ApiBody({ type: UpdateExpressionDto })
  @ApiOkResponse({ type: UpdateExpressionResponseDto })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async updateExpression(
    @Body() updateExpressionDto: UpdateExpressionDto,
  ): Promise<UpdateExpressionResponseDto> {
    return this.expressionService.updateExpression(
      updateExpressionDto.expressionUuid,
      updateExpressionDto,
    );
  }

  @Delete('expressions')
  @ApiOperation({ summary: '표현 훈련 삭제' })
  @ApiBody({ type: DeleteExpressionDto })
  @ApiOkResponse({ type: DeleteExpressionResponseDto })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async deleteExpression(
    @Body() deleteExpressionDto: DeleteExpressionDto,
  ): Promise<DeleteExpressionResponseDto> {
    return this.expressionService.deleteExpression(
      deleteExpressionDto.childUuid,
      deleteExpressionDto.expressionUuid,
    );
  }

  @Post('expressions/video')
  @ApiOperation({ summary: '표현에 비디오 URL 연결' })
  @ApiBody({ type: LinkVideoUrlDto })
  @ApiOkResponse({ type: LinkVideoUrlResponseDto })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async linkVideoUrl(
    @Body() linkVideoUrlDto: LinkVideoUrlDto,
  ): Promise<LinkVideoUrlResponseDto> {
    return this.expressionService.linkVideoUrl(
      linkVideoUrlDto.childUuid,
      linkVideoUrlDto.expressionUuid,
      linkVideoUrlDto.videoUrl,
    );
  }

  @Get('expressions/:expressionId/video/:childId')
  @ApiOperation({ summary: '표현 비디오 URL 조회' })
  @ApiParam({
    name: 'expressionId',
    description: '표현 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiParam({
    name: 'childId',
    description: '아동 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiOkResponse({ type: GetVideoUrlResponseDto })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async getVideoUrl(
    @Param('expressionId') expressionId: string,
    @Param('childId') childId: string,
  ): Promise<GetVideoUrlResponseDto> {
    return this.expressionService.getVideoUrl(childId, expressionId);
  }

  @Post('sessions/start')
  @ApiOperation({ summary: '표현 훈련 세션 시작' })
  @ApiOkResponse({ type: StartSessionResponseDto })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async startSession(
    @Body() startSessionDto: StartSessionDto,
  ): Promise<StartSessionResponseDto> {
    return this.expressionService.startSession(startSessionDto.childUuid);
  }

  @Post('sessions/end')
  @ApiOperation({ summary: '표현 훈련 세션 종료' })
  @ApiBody({ type: EndSessionDto })
  @ApiOkResponse({ type: EndSessionResponseDto })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async endSession(
    @Body() endSessionDto: EndSessionDto,
  ): Promise<EndSessionResponseDto> {
    return this.expressionService.endSession(
      endSessionDto.childUuid,
      endSessionDto.sessionUuid,
    );
  }

  @Post('sessions/data')
  @ApiOperation({ summary: '표현 훈련 세션 데이터 업데이트' })
  @ApiBody({ type: PutSessionDataDto })
  @ApiOkResponse({ type: PutSessionDataResponseDto })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async putSessionData(
    @Body() putSessionDataDto: PutSessionDataDto,
  ): Promise<PutSessionDataResponseDto> {
    return this.expressionService.putSessionData(
      putSessionDataDto.childUuid,
      putSessionDataDto.sessionUuid,
      putSessionDataDto,
    );
  }

  @Get('sessions/:sessionId')
  @ApiOperation({ summary: '표현 훈련 세션 상세 조회' })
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
    return this.expressionService.getSessionDetail(sessionId);
  }
}
