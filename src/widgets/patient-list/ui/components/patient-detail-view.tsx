import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { TrendingUp, Clock, Smile, Award } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { PatientDetail } from '../../model/patient-data';
import { patientQuizData } from '../../model/quiz-data';
import { PatientQuizView } from './patient-quiz-view';

interface PatientDetailViewProps {
  patientDetail: PatientDetail;
}

export function PatientDetailView({ patientDetail }: PatientDetailViewProps) {
  const { patient, stats, monthlyProgress } = patientDetail;
  const [selectedStep, setSelectedStep] = useState<number | null>(null);

  const getStepColor = (step: number) => {
    switch (step) {
      case 1:
        return 'bg-blue-100 text-blue-800';
      case 2:
        return 'bg-orange-100 text-orange-800';
      case 3:
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getWeakEmotion = () => {
    const quizData = patientQuizData[patient.id]?.[1];
    if (!quizData) return '데이터 없음';

    const emotionErrors: Record<string, number> = {};

    quizData.forEach((question) => {
      if (question.userAnswer && !question.isCorrect) {
        const correctAnswer = question.correctAnswer;
        emotionErrors[correctAnswer] = (emotionErrors[correctAnswer] || 0) + 1;
      }
    });

    const weakEmotion = Object.keys(emotionErrors).reduce(
      (a, b) => (emotionErrors[a] > emotionErrors[b] ? a : b),
      '없음'
    );

    return Object.keys(emotionErrors).length > 0 ? weakEmotion : '없음';
  };

  const getInitials = (name: string) => {
    return name.charAt(0);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarFallback className="bg-blue-100 text-blue-700 font-bold text-xl">
                {getInitials(patient.name)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <CardTitle className="text-2xl">{patient.name}</CardTitle>
              <div className="text-muted-foreground">
                {patient.age}세 · {patient.gender} · {patient.diagnosis}
              </div>
            </div>
            <Badge
              className={getStepColor(patient.currentStep)}
              variant="secondary"
            >
              현재 {patient.currentStep}단계
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-lg font-bold text-slate-700">
                {patient.totalSessions}
              </div>
              <div className="text-sm text-muted-foreground">총 훈련 수</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-slate-700">
                {patient.startDate}
              </div>
              <div className="text-sm text-muted-foreground">훈련 시작일</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-slate-700">
                {stats.consecutiveDays}일
              </div>
              <div className="text-sm text-muted-foreground">연속 훈련</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-slate-700">
                {Math.round(stats.totalTrainingTime / 60)}시간
              </div>
              <div className="text-sm text-muted-foreground">총 훈련 시간</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              평균 정확도
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-700">
              {stats.averageAccuracy.toFixed(1)}%
            </div>
            <Progress value={stats.averageAccuracy} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Clock className="w-4 h-4" />
              평균 반응 시간
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-700">
              {stats.averageResponseTime.toFixed(1)}초
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Award className="w-4 h-4" />
              평균 점수
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-700">
              {stats.averageScore.toFixed(1)}점
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Smile className="w-4 h-4" />
              취약 감정
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-700">
              {getWeakEmotion()}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>월별 진행도</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyProgress}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="accuracy"
                  stroke="#8b5cf6"
                  strokeWidth={2}
                  name="정확도 (%)"
                />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#06b6d4"
                  strokeWidth={2}
                  name="점수"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>훈련 컨텐츠</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3 mb-6">
              <Button
                variant={selectedStep === 1 ? 'default' : 'outline'}
                className={`flex items-center gap-2 ${getStepColor(1)} ${
                  selectedStep === 1
                    ? 'hover:bg-blue-100 hover:text-blue-800'
                    : 'bg-white'
                }`}
                onClick={() => setSelectedStep(1)}
              >
                1단계 퀴즈
                <Badge variant="secondary" className="ml-1 text-xs bg-gray-200">
                  {patientQuizData[patient.id]?.[1]?.length || 0}문제
                </Badge>
              </Button>

              <Button
                variant={selectedStep === 2 ? 'default' : 'outline'}
                className={`flex items-center gap-2 ${getStepColor(2)} ${
                  selectedStep === 2
                    ? 'hover:bg-orange-100 hover:text-orange-800'
                    : 'bg-white'
                }`}
                onClick={() => setSelectedStep(2)}
              >
                2단계 훈련
                <Badge variant="secondary" className="ml-1 text-xs bg-gray-200">
                  음성
                </Badge>
              </Button>

              <Button
                variant={selectedStep === 3 ? 'default' : 'outline'}
                className={`flex items-center gap-2 ${getStepColor(3)} ${
                  selectedStep === 3
                    ? 'hover:bg-green-100 hover:text-green-800'
                    : 'bg-white'
                }`}
                onClick={() => setSelectedStep(3)}
              >
                3단계 분석
                <Badge variant="secondary" className="ml-1 text-xs bg-gray-200">
                  영상
                </Badge>
              </Button>
            </div>

            {selectedStep === 1 ? (
              patientQuizData[patient.id]?.[1] ? (
                <PatientQuizView
                  questions={patientQuizData[patient.id][1]}
                  step={1}
                />
              ) : (
                <div className="text-center text-muted-foreground py-8">
                  <div className="text-lg mb-2">📝</div>
                  <p>1단계 퀴즈 데이터가 없습니다.</p>
                </div>
              )
            ) : selectedStep === 2 ? (
              <div className="text-center text-muted-foreground py-8">
                <div className="text-lg mb-2">🎥</div>
                <p>2단계 영상 훈련은 준비 중입니다.</p>
              </div>
            ) : selectedStep === 3 ? (
              <div className="text-center text-muted-foreground py-8">
                <div className="text-lg mb-2">📊</div>
                <p>3단계 분석 리포트는 준비 중입니다.</p>
              </div>
            ) : (
              <div className="text-center text-muted-foreground py-8">
                <div className="text-lg mb-2">📚</div>
                <p>단계를 선택하면 해당 훈련 컨텐츠를 확인할 수 있습니다.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
