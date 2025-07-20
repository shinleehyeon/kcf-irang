'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, BarChart, Bar } from 'recharts';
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
  // 정확도 추이 차트 데이터 생성
  const accuracyProgressData = stepData.map((patient) => {
    const sessionData = patient.sessions.map((session, index) => ({
      session: `세션 ${index + 1}`,
      date: session.date,
      [patient.patientName]: session.accuracy,
    }));
    return sessionData;
  }).flat().reduce((acc: ChartDataPoint[], curr) => {
    const existing = acc.find(item => item.session === curr.session);
    if (existing) {
      Object.assign(existing, curr);
    } else {
      acc.push(curr);
    }
    return acc;
  }, []);

  // 환아별 평균 정확도 데이터
  const averageAccuracyData = stepData.map((patient) => ({
    name: patient.patientName,
    averageAccuracy: patient.averageAccuracy,
    sessions: patient.totalSessions,
    progress: patient.progressRate,
  }));

  const chartConfig = {
    '김○○': { color: 'hsl(var(--chart-1))' },
    '박○○': { color: 'hsl(var(--chart-2))' },
    '최○○': { color: 'hsl(var(--chart-3))' },
    '홍○○': { color: 'hsl(var(--chart-4))' },
    '정○○': { color: 'hsl(var(--chart-5))' },
  };

  return (
    <>
      {/* 정확도 추이 차트 */}
      <Card>
        <CardHeader>
          <CardTitle>{stepNumber}단계 정확도 추이</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={accuracyProgressData}>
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
                  domain={[0, 100]}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                {stepData.map((patient) => (
                  <Line
                    key={patient.patientId}
                    type="monotone"
                    dataKey={patient.patientName}
                    stroke={chartConfig[patient.patientName as keyof typeof chartConfig]?.color}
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

      {/* 환아별 평균 정확도 차트 */}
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
                  formatter={(value) => [
                    `${value}%`,
                    '평균 정확도'
                  ]}
                />
                <Bar
                  dataKey="averageAccuracy"
                  fill="hsl(var(--chart-1))"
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