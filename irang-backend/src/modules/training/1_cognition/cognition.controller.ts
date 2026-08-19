import { Controller, Post, Get, Body, Param, Req } from '@nestjs/common';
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
import { Request } from 'express';

@ApiTags('[Training] 1 - Cognition')
@Controller('training/cognition')
export class CognitionController {
  constructor(private readonly cognitionService: CognitionService) {}

  @Post('sessions')
  @ApiOperation({ summary: '감정 인식 훈련 세션 시작' })
  @ApiOkResponse({ type: SessionStartResponseDto })
  @ApiResponse({ status: 400, description: '잘못된 요청입니다.' })
  async createSession(@Req() req: Request): Promise<SessionStartResponseDto> {
    return this.cognitionService.createSession(req.cookies.id);
  }

  @Post('attempts/quizzes/:attemptUuid')
  @ApiOperation({ summary: '새로운 퀴즈 생성' })
  @ApiParam({
    name: 'attemptUuid',
    description: '시도 UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiOkResponse({ type: QuizResponseDto })
  @ApiResponse({ status: 400, description: '잘못된 요청입니다.' })
  async generateQuiz(
    @Param('attemptUuid') attemptUuid: string,
  ): Promise<QuizResponseDto> {
    return this.cognitionService.generateQuiz(attemptUuid);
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
      submitAnswerDto.quizId,
      submitAnswerDto.selectedIndex,
    );
  }

  @Get('attempts/result/:attemptId')
  @ApiOperation({ summary: '세션 결과 조회' })
  @ApiParam({
    name: 'attemptId',
    description: '시도 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiOkResponse({ type: SessionResultResponseDto })
  @ApiResponse({ status: 400, description: '잘못된 요청입니다.' })
  @ApiResponse({ status: 404, description: '세션을 찾을 수 없습니다.' })
  async getSessionResult(
    @Param('attemptId') attemptId: string,
  ): Promise<SessionResultResponseDto> {
    return this.cognitionService.getSessionResult(attemptId);
  }
}
