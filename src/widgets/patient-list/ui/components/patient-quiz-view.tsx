import React, { useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle, XCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { QuizQuestion } from '../../model/quiz-data';

interface PatientQuizViewProps {
  questions: QuizQuestion[];
  step: number;
}

export function PatientQuizView({ questions, step }: PatientQuizViewProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const getStepColor = (step: number) => {
    switch (step) {
      case 1:
        return 'bg-blue-100 text-blue-800'; // 파란색
      case 2:
        return 'bg-orange-100 text-orange-800'; // 주황색
      case 3:
        return 'bg-green-100 text-green-800'; // 초록색
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (!questions || questions.length === 0) {
    return (
      <Card>
        <CardContent className="py-8">
          <div className="text-center text-muted-foreground">
            <div className="text-lg mb-2">📝</div>
            <p>{step}단계 퀴즈 데이터가 없습니다.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const canGoPrev = currentQuestionIndex > 0;
  const canGoNext = currentQuestionIndex < questions.length - 1;

  const handlePrevQuestion = () => {
    if (canGoPrev) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleNextQuestion = () => {
    if (canGoNext) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Badge className={getStepColor(step)} variant="secondary">
            {step}단계
          </Badge>
          <span className="text-sm text-muted-foreground">
            {currentQuestionIndex + 1} / {questions.length} 문제
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handlePrevQuestion}
            disabled={!canGoPrev}
            className="flex items-center gap-1"
          >
            <ChevronLeft className="w-4 h-4" />
            이전
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleNextQuestion}
            disabled={!canGoNext}
            className="flex items-center gap-1"
          >
            다음
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <Card className="overflow-hidden transition-all duration-300">
        <CardHeader className="pb-3">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-2">
              <Badge className="bg-purple-500 text-white text-sm px-3 py-1 rounded-full">
                Q{currentQuestionIndex + 1}
              </Badge>
              {currentQuestion.isCorrect !== undefined &&
                (currentQuestion.isCorrect ? (
                  <CheckCircle className="w-4 h-4 text-green-500" />
                ) : (
                  <XCircle className="w-4 h-4 text-red-500" />
                ))}
            </div>
            {currentQuestion.responseTime && (
              <div className="text-xs text-muted-foreground">
                응답시간: {currentQuestion.responseTime}초
              </div>
            )}
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="text-sm font-medium text-gray-700">
            {currentQuestion.question}
          </div>

          <div className="flex justify-center">
            <div className="relative bg-gray-100 rounded-lg overflow-hidden w-80 h-48">
              <img
                src="/image/emotion/face.jpg"
                alt="상황 이미지"
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    parent.innerHTML = `
                      <div class="w-full h-full flex items-center justify-center bg-gray-200">
                        <div class="text-gray-500 text-center">
                          <div class="text-2xl mb-2">이미지</div>
                          <div class="text-sm">face.jpg</div>
                        </div>
                      </div>
                    `;
                  }
                }}
              />
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {currentQuestion.choices.map((choice, index) => {
                const isSelected = currentQuestion.userAnswer === choice.text;
                const isCorrect = choice.isCorrect;

                let borderColor = 'border-gray-200';
                let bgColor = 'bg-white';

                if (isSelected && isCorrect) {
                  borderColor = 'border-green-500';
                  bgColor = 'bg-green-50';
                } else if (isSelected && !isCorrect) {
                  borderColor = 'border-red-500';
                  bgColor = 'bg-red-50';
                } else if (!isSelected && isCorrect) {
                  borderColor = 'border-green-300';
                  bgColor = 'bg-green-25';
                }

                return (
                  <div
                    key={choice.id}
                    className={`p-6 border-2 rounded-2xl ${borderColor} ${bgColor} relative transition-all duration-200 cursor-pointer hover:shadow-md`}
                  >
                    <div className="text-center">
                      <div className="text-lg font-semibold text-gray-800">
                        {index + 1} {choice.text}
                      </div>
                    </div>

                    {isSelected && (
                      <div className="absolute -top-2 -right-2">
                        {isCorrect ? (
                          <CheckCircle className="w-6 h-6 text-green-500 bg-white rounded-full" />
                        ) : (
                          <XCircle className="w-6 h-6 text-red-500 bg-white rounded-full" />
                        )}
                      </div>
                    )}

                    {!isSelected && isCorrect && currentQuestion.userAnswer && (
                      <div className="absolute -top-2 -right-2">
                        <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-xs">
                          ✓
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {currentQuestion.userAnswer && (
            <div className="grid grid-cols-2 gap-4 mt-4 p-3 bg-gray-50 rounded-lg text-sm">
              <div>
                <span className="text-muted-foreground">정답:</span>
                <span className="ml-1 font-medium">
                  {currentQuestion.correctAnswer}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground">선택한 답:</span>
                <span
                  className={`ml-1 font-medium ${currentQuestion.isCorrect ? 'text-green-600' : 'text-red-600'}`}
                >
                  {currentQuestion.userAnswer}
                </span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex justify-center mt-4">
        <div className="flex space-x-2">
          {questions.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentQuestionIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                index === currentQuestionIndex
                  ? 'bg-blue-500'
                  : index < currentQuestionIndex
                    ? 'bg-green-400'
                    : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
