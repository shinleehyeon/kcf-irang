import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  Calendar,
  TrendingUp,
  Clock,
  Target,
  Award,
} from 'lucide-react';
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

interface PatientDetailViewProps {
  patientDetail: PatientDetail;
}

export function PatientDetailView({ patientDetail }: PatientDetailViewProps) {
  const { patient, stats, recentSessions, monthlyProgress } = patientDetail;

  const getStepColor = (step: number) => {
    switch (step) {
      case 1: return 'bg-blue-100 text-blue-800';
      case 2: return 'bg-purple-100 text-purple-800';
      case 3: return 'bg-indigo-100 text-indigo-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getInitials = (name: string) => {
    return name.charAt(0);
  };

  return (
    <div className="space-y-6">
      {/* 환아 프로필 */}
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
            <Badge className={getStepColor(patient.currentStep)} variant="secondary">
              현재 {patient.currentStep}단계
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-lg font-bold text-slate-700">{patient.totalSessions}</div>
              <div className="text-sm text-muted-foreground">총 세션 수</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-slate-700">{patient.startDate}</div>
              <div className="text-sm text-muted-foreground">훈련 시작일</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-slate-700">{stats.consecutiveDays}일</div>
              <div className="text-sm text-muted-foreground">연속 훈련</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-slate-700">{Math.round(stats.totalTrainingTime / 60)}시간</div>
              <div className="text-sm text-muted-foreground">총 훈련 시간</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 핵심 성과 지표 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              평균 정확도
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-700">{stats.averageAccuracy.toFixed(1)}%</div>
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
            <div className="text-2xl font-bold text-slate-700">{stats.averageResponseTime.toFixed(1)}초</div>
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
            <div className="text-2xl font-bold text-slate-700">{stats.averageScore.toFixed(1)}점</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Target className="w-4 h-4" />
              개선율
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-700">+{stats.improvementRate.toFixed(1)}%</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 월별 진행도 차트 */}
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

        {/* 최근 세션 기록 */}
        <Card>
          <CardHeader>
            <CardTitle>최근 세션 기록</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 max-h-80 overflow-y-auto">
              {recentSessions.map((session) => (
                <div
                  key={session.sessionId}
                  className="p-4 border rounded-lg space-y-3"
                >
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span className="font-medium">{session.date}</span>
                        <Badge className={getStepColor(session.step)} variant="outline">
                          {session.step}단계
                        </Badge>
                        <Badge className={getDifficultyColor(session.difficulty)} variant="outline">
                          {session.difficulty}
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        소요 시간: {session.duration}분
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-green-600">
                        {session.accuracy}%
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {session.score}점
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">문제 수:</span>
                      <span className="ml-1 font-medium">{session.questionsTotal}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">정답:</span>
                      <span className="ml-1 font-medium">{session.questionsCorrect}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">반응시간:</span>
                      <span className="ml-1 font-medium">{session.responseTime}초</span>
                    </div>
                  </div>

                  <div className="p-3 bg-blue-50 rounded-lg">
                    <div className="text-sm font-medium text-blue-900 mb-1">담당자 노트</div>
                    <div className="text-sm text-blue-800">{session.notes}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
} 