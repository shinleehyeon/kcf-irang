'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';
import { StepTrainingData } from '../../model/step-data';

interface StepChartProps {
  stepData: StepTrainingData[];
  stepNumber: 1 | 2 | 3;
}

interface ChartDataPoint {
  session: string;
  date: string;
  [patientName: string]: string | number;
}

export function StepChart({ stepData, stepNumber }: StepChartProps) {
  // 반응 시간 추이 차트 데이터 생성 - 세션별로 모든 환아 데이터를 포함
  const maxSessions = Math.max(...stepData.map((p) => p.sessions.length));
  const responseTimeProgressData = [];

  for (let i = 0; i < maxSessions; i++) {
    const sessionData: ChartDataPoint = {
      session: `세션 ${i + 1}`,
      date: '',
    };

    stepData.forEach((patient) => {
      if (patient.sessions[i]) {
        sessionData[patient.patientName] = patient.sessions[i].responseTime;
        if (!sessionData.date) {
          sessionData.date = patient.sessions[i].date;
        }
      }
    });

    responseTimeProgressData.push(sessionData);
  }

  const averageAccuracyData = stepData.map((patient) => ({
    name: patient.patientName,
    averageAccuracy: patient.averageAccuracy,
    sessions: patient.totalSessions,
    progress: patient.progressRate,
  }));

  const chartConfig = {
    '김○○': { color: '#3b82f6' },
    '박○○': { color: '#ef4444' },
    '최○○': { color: '#22c55e' },
    '홍○○': { color: '#f59e0b' },
    '정○○': { color: '#8b5cf6' },
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>{stepNumber}단계 선지 선택 반응 시간 추이</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={responseTimeProgressData}>
                <XAxis
                  dataKey="session"
                  tick={{ fontSize: 12 }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  tick={{ fontSize: 12 }}
                  tickLine={false}
                  axisLine={false}
                  domain={[0, 10]}
                  label={{
                    value: '반응 시간 (초)',
                    angle: -90,
                    position: 'insideLeft',
                  }}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                {stepData.map((patient) => (
                  <Line
                    key={patient.patientId}
                    type="monotone"
                    dataKey={patient.patientName}
                    stroke={
                      chartConfig[
                        patient.patientName as keyof typeof chartConfig
                      ]?.color
                    }
                    strokeWidth={2}
                    dot={{ r: 0 }}
                    activeDot={{ r: 4 }}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{stepNumber}단계 환아별 평균 정확도</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={averageAccuracyData}>
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 12 }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  tick={{ fontSize: 12 }}
                  tickLine={false}
                  axisLine={false}
                  domain={[0, 100]}
                />
                <ChartTooltip
                  content={<ChartTooltipContent />}
                  formatter={(value) => [`${value}%`, '평균 정확도']}
                />
                <Bar
                  dataKey="averageAccuracy"
                  fill="#3b82f6"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </>
  );
}
