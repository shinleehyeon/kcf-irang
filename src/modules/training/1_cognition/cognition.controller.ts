import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { CognitionService } from './cognition.service';
import {
  CreateSessionDto,
  SessionStartResponseDto,
} from './dto/create-session.dto';
import { GenerateQuizDto, QuizResponseDto } from './dto/generate-quiz.dto';
import {
  SubmitAnswerDto,
  SubmitAnswerResponseDto,
} from './dto/submit-answer.dto';
import { SessionResultResponseDto } from './dto/get-result.dto';

@ApiTags('1 - Cognition')
@Controller('training/cognition')
export class CognitionController {
  constructor(private readonly cognitionService: CognitionService) {}

  @Post('sessions')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: '감정 인식 훈련 세션 시작',
    description: '새로운 감정 인식 훈련 세션을 시작합니다.',
  })
  @ApiResponse({
    status: 201,
    description: '세션이 성공적으로 시작되었습니다.',
    type: SessionStartResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async createSession(
    @Body() createSessionDto: CreateSessionDto,
  ): Promise<SessionStartResponseDto> {
    return this.cognitionService.createSession(createSessionDto.childId);
  }

  @Post('attempts/:attemptId/quizzes')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: '새로운 퀴즈 생성',
    description: '감정 인식 훈련을 위한 새로운 퀴즈를 생성합니다.',
  })
  @ApiParam({
    name: 'attemptId',
    description: '시도 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiResponse({
    status: 201,
    description: '퀴즈가 성공적으로 생성되었습니다.',
    type: QuizResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async generateQuiz(
    @Param('attemptId') attemptId: string,
    @Body() generateQuizDto: GenerateQuizDto,
  ): Promise<QuizResponseDto> {
    return this.cognitionService.generateQuiz(
      generateQuizDto.childId,
      attemptId,
    );
  }

  @Post('quizzes/:quizId/answers')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: '퀴즈 답변 제출',
    description: '감정 인식 퀴즈에 대한 답변을 제출합니다.',
  })
  @ApiParam({
    name: 'quizId',
    description: '퀴즈 ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiResponse({
    status: 200,
    description: '답변이 성공적으로 제출되었습니다.',
    type: SubmitAnswerResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  async submitQuizAnswer(
    @Param('quizId') quizId: string,
    @Body() submitAnswerDto: SubmitAnswerDto,
  ): Promise<SubmitAnswerResponseDto> {
    return this.cognitionService.submitQuizAnswer(
      submitAnswerDto.childId,
      quizId,
      submitAnswerDto.selectedIndex,
    );
  }

  @Get('attempts/:attemptId/result/:childId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: '세션 결과 조회',
    description: '감정 인식 훈련 세션의 결과를 조회합니다.',
  })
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
  @ApiResponse({
    status: 200,
    description: '세션 결과가 성공적으로 조회되었습니다.',
    type: SessionResultResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: '잘못된 요청입니다.',
  })
  @ApiResponse({
    status: 404,
    description: '세션을 찾을 수 없습니다.',
  })
  async getSessionResult(
    @Param('attemptId') attemptId: string,
    @Param('childId') childId: string,
  ): Promise<SessionResultResponseDto> {
    return this.cognitionService.getSessionResult(childId, attemptId);
  }
}
