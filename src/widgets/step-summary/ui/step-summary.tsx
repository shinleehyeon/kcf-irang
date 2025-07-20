'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  step1Data,
  step2Data,
  step3Data,
  stepStatistics,
  StepTrainingData,
} from '../model/step-data';
import { StepChart } from './components/step-chart';

export function StepSummary() {
  const [selectedStep, setSelectedStep] = useState<1 | 2 | 3>(1);

  const getCurrentStepData = (): StepTrainingData[] => {
    switch (selectedStep) {
      case 1:
        return step1Data;
      case 2:
        return step2Data;
      case 3:
        return step3Data;
      default:
        return step1Data;
    }
  };

  const getCurrentStepStats = () => {
    switch (selectedStep) {
      case 1:
        return stepStatistics.step1;
      case 2:
        return stepStatistics.step2;
      case 3:
        return stepStatistics.step3;
      default:
        return stepStatistics.step1;
    }
  };

  const stepData = getCurrentStepData();
  const stepStats = getCurrentStepStats();

  return (
    <div className="p-6 space-y-6">
      {/* 헤더 */}
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">단계별 요약</h1>
        
        {/* 단계 선택 탭 */}
        <div className="flex gap-2">
          {[1, 2, 3].map((step) => (
            <Button
              key={step}
              variant={selectedStep === step ? 'default' : 'outline'}
              onClick={() => setSelectedStep(step as 1 | 2 | 3)}
              className="px-6"
            >
              {step}단계
            </Button>
          ))}
        </div>
      </div>

      {/* 단계별 통계 카드 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              참여 환아 수
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stepStats.totalPatients}명</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              평균 반응 시간
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stepStats.averageResponseTime}초</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              평균 진척도
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stepStats.averageProgress}%</div>
            <Progress value={stepStats.averageProgress} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              완료율
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stepStats.completionRate}%</div>
            <Progress value={stepStats.completionRate} className="mt-2" />
          </CardContent>
        </Card>
      </div>

      {/* 차트 섹션 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <StepChart stepData={stepData} stepNumber={selectedStep} />
      </div>

      {/* 환아별 상세 정보 */}
      <Card>
        <CardHeader>
          <CardTitle>{selectedStep}단계 환아별 상세 현황</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {stepData.map((patient) => (
              <div
                key={patient.patientId}
                className="flex items-center justify-between p-4 border rounded-lg"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{patient.patientName}</span>
                    <Badge variant="outline">{patient.step}단계</Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    마지막 훈련: {patient.lastTrainingDate}
                  </div>
                </div>

                <div className="text-right space-y-1">
                  <div className="text-lg font-semibold">
                    {patient.averageResponseTime}초
                  </div>
                  <div className="text-sm text-muted-foreground">
                    총 {patient.totalSessions}회 세션
                  </div>
                </div>

                <div className="w-24">
                  <div className="text-sm text-muted-foreground mb-1">
                    진척도
                  </div>
                  <Progress value={patient.progressRate} />
                  <div className="text-xs text-muted-foreground mt-1">
                    {patient.progressRate}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
} 