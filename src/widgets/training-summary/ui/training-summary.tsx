'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, TrendingUp, Target, Activity } from 'lucide-react';
import {
  MonthlyPerformanceChart,
  StepDistributionChart,
  DiagnosisDistributionChart,
} from './components';

export function TrainingSummary() {
  const chartConfig = {
    patient1: {
      label: '김○○',
      color: '#8b5cf6',
    },
    patient2: {
      label: '홍○○',
      color: '#06b6d4',
    },
    patient3: {
      label: '박○○',
      color: '#10b981',
    },
    patient4: {
      label: '최○○',
      color: '#f59e0b',
    },
    patient5: {
      label: '정○○',
      color: '#ef4444',
    },
  };

  const patientMonthlyPerformance = [
    {
      month: '1월',
      patient1: 60,
      patient2: 55,
      patient3: 40,
      patient4: 35,
      patient5: 30,
    },
    {
      month: '2월',
      patient1: 70,
      patient2: 65,
      patient3: 50,
      patient4: 45,
      patient5: 40,
    },
    {
      month: '3월',
      patient1: 85,
      patient2: 80,
      patient3: 65,
      patient4: 60,
      patient5: 55,
    },
    {
      month: '4월',
      patient1: 90,
      patient2: 85,
      patient3: 70,
      patient4: 65,
      patient5: 60,
    },
    {
      month: '5월',
      patient1: 80,
      patient2: 75,
      patient3: 60,
      patient4: 55,
      patient5: 50,
    },
    {
      month: '6월',
      patient1: 65,
      patient2: 60,
      patient3: 45,
      patient4: 40,
      patient5: 35,
    },
    {
      month: '7월',
      patient1: 55,
      patient2: 50,
      patient3: 35,
      patient4: 30,
      patient5: 25,
    },
    {
      month: '8월',
      patient1: 70,
      patient2: 65,
      patient3: 50,
      patient4: 45,
      patient5: 40,
    },
    {
      month: '9월',
      patient1: 85,
      patient2: 80,
      patient3: 65,
      patient4: 60,
      patient5: 55,
    },
    {
      month: '10월',
      patient1: 95,
      patient2: 90,
      patient3: 75,
      patient4: 70,
      patient5: 65,
    },
    {
      month: '11월',
      patient1: 85,
      patient2: 80,
      patient3: 65,
      patient4: 60,
      patient5: 55,
    },
    {
      month: '12월',
      patient1: 75,
      patient2: 70,
      patient3: 55,
      patient4: 50,
      patient5: 45,
    },
  ];

  const stepDistribution = [
    { step: '1단계', count: 1, percentage: 20, color: '#fef3c7' },
    { step: '2단계', count: 2, percentage: 40, color: '#fed7aa' },
    { step: '3단계', count: 2, percentage: 40, color: '#fecaca' },
  ];

  const diagnosisDistribution = [
    { name: '자폐스펙트럼장애', value: 2, percentage: 40, color: '#ddd6fe' },
    { name: '언어발달지연', value: 2, percentage: 40, color: '#bfdbfe' },
    { name: '주의력결핍', value: 1, percentage: 20, color: '#bbf7d0' },
  ];

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-3xl font-bold">종합 요약</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center text-muted-foreground justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">총 환아 수</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5명</div>
            <p className="text-xs text-muted-foreground">전월 대비 +2명</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center text-muted-foreground justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">평균 진행률</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">85%</div>
            <p className="text-xs text-muted-foreground">전월 대비 +12%</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center text-muted-foreground justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">활성 환아</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3명</div>
            <p className="text-xs text-muted-foreground">전체의 60%</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center text-muted-foreground justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">주간 참여도</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">81%</div>
            <p className="text-xs text-muted-foreground">지난주 대비 +5%</p>
          </CardContent>
        </Card>
      </div>

      <MonthlyPerformanceChart
        data={patientMonthlyPerformance}
        chartConfig={chartConfig}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <StepDistributionChart
          data={stepDistribution}
          chartConfig={chartConfig}
        />

        <DiagnosisDistributionChart
          data={diagnosisDistribution}
          chartConfig={chartConfig}
        />
      </div>
    </div>
  );
}
