import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiOkResponse,
  ApiBody,
} from '@nestjs/swagger';
import { CognitionService } from './cognition.service';
import { SessionStartResponseDto } from './dto/create-session.dto';
import { QuizResponseDto } from './dto/quiz.dto';
import {
  SubmitAnswerDto,
  SubmitAnswerResponseDto,
} from './dto/submit-answer.dto';
import { SessionResultResponseDto } from './dto/get-result.dto';

@ApiTags('[Training] 1 - Cognition')
@Controller('training/cognition')
export class CognitionController {
  constructor(private readonly cognitionService: CognitionService) {}

  @Post('sessions/:childUuid')
  @ApiOperation({ summary: '감정 인식 훈련 세션 시작' })
  @ApiOkResponse({ type: SessionStartResponseDto })
  @ApiResponse({ status: 400, description: '잘못된 요청입니다.' })
  async createSession(
    @Param('childUuid') childUuid: string,
  ): Promise<SessionStartResponseDto> {
    return this.cognitionService.createSession(childUuid);
  }

  @Post('attempts/quizzes/:attemptUuid/:childUuid')
  @ApiOperation({ summary: '새로운 퀴즈 생성' })
  @ApiParam({
    name: 'attemptUuid',
    description: '시도 UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiParam({
    name: 'childUuid',
    description: '아동 UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiOkResponse({ type: QuizResponseDto })
  @ApiResponse({ status: 400, description: '잘못된 요청입니다.' })
  async generateQuiz(
    @Param('attemptUuid') attemptUuid: string,
    @Param('childUuid') childUuid: string,
  ): Promise<QuizResponseDto> {
    return this.cognitionService.generateQuiz(childUuid, attemptUuid);
  }

  @Post('quizzes/answers')
  @ApiOperation({ summary: '퀴즈 답변 제출' })
  @ApiBody({ type: SubmitAnswerDto })
  @ApiOkResponse({ type: SubmitAnswerResponseDto })
  @ApiResponse({ status: 400, description: '잘못된 요청입니다.' })
  async submitQuizAnswer(
    @Body() submitAnswerDto: SubmitAnswerDto,
  ): Promise<SubmitAnswerResponseDto> {
    return this.cognitionService.submitQuizAnswer(
      submitAnswerDto.childId,
      submitAnswerDto.quizId,
      submitAnswerDto.selectedIndex,
    );
  }

  @Get('attempts/result/:attemptId/:childId')
  @ApiOperation({ summary: '세션 결과 조회' })
  @ApiParam({
    name: 'attemptId',
    description: '시도 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiParam({
    name: 'childId',
    description: '아동 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiOkResponse({ type: SessionResultResponseDto })
  @ApiResponse({ status: 400, description: '잘못된 요청입니다.' })
  @ApiResponse({ status: 404, description: '세션을 찾을 수 없습니다.' })
  async getSessionResult(
    @Param('attemptId') attemptId: string,
    @Param('childId') childId: string,
  ): Promise<SessionResultResponseDto> {
    return this.cognitionService.getSessionResult(childId, attemptId);
  }
}
