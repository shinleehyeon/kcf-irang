import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiOkResponse,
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
} from './dto/expression.dto';
import {
  StartSessionDto,
  StartSessionResponseDto,
  EndSessionDto,
  EndSessionResponseDto,
  PutSessionDataDto,
  PutSessionDataResponseDto,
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

  @Delete('expressions/:expressionId')
  @ApiOperation({ summary: '표현 훈련 삭제' })
  @ApiParam({
    name: 'expressionId',
    description: '표현 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiOkResponse({ type: DeleteExpressionResponseDto })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async deleteExpression(
    @Param('expressionId') expressionId: string,
    @Body() deleteExpressionDto: DeleteExpressionDto,
  ): Promise<DeleteExpressionResponseDto> {
    return this.expressionService.deleteExpression(
      deleteExpressionDto.childId,
      expressionId,
    );
  }

  @Post('expressions/:expressionId/video')
  @ApiOperation({ summary: '표현에 비디오 URL 연결' })
  @ApiParam({
    name: 'expressionId',
    description: '표현 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiOkResponse({ type: LinkVideoUrlResponseDto })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async linkVideoUrl(
    @Param('expressionId') expressionId: string,
    @Body() linkVideoUrlDto: LinkVideoUrlDto,
  ): Promise<LinkVideoUrlResponseDto> {
    return this.expressionService.linkVideoUrl(
      linkVideoUrlDto.childId,
      expressionId,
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

  @Post('sessions')
  @ApiOperation({ summary: '표현 훈련 세션 시작' })
  @ApiOkResponse({ type: StartSessionResponseDto })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async startSession(
    @Body() startSessionDto: StartSessionDto,
  ): Promise<StartSessionResponseDto> {
    return this.expressionService.startSession(startSessionDto.childId);
  }

  @Post('sessions/:sessionId/end')
  @ApiOperation({ summary: '표현 훈련 세션 종료' })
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
    return this.expressionService.endSession(endSessionDto.childId, sessionId);
  }

  @Post('sessions/:sessionId/data')
  @ApiOperation({ summary: '표현 훈련 세션 데이터 업데이트' })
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
    return this.expressionService.putSessionData(
      childId,
      sessionId,
      sessionData,
    );
  }
}
