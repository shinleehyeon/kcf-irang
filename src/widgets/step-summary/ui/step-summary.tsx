'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ArrowLeft, Search, Home, User, Clock } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import {
  step1Data,
  step2Data,
  step3Data,
  stepStatistics,
  StepTrainingData,
} from '../model/step-data';
import { StepChart } from './components/step-chart';

interface PatientSummary {
  patientId: string;
  patientName: string;
  currentStep: number;
  totalSessions: number;
  overallProgress: number;
  lastTrainingDate: string;
  stepData: StepTrainingData[];
}

export function StepSummary() {
  const [selectedPatient, setSelectedPatient] = useState<PatientSummary | null>(
    null
  );
  const [selectedStep, setSelectedStep] = useState<1 | 2 | 3>(1);

  const getAllPatients = (): PatientSummary[] => {
    const patientMap = new Map<string, PatientSummary>();

    [...step1Data, ...step2Data, ...step3Data].forEach((data) => {
      if (!patientMap.has(data.patientId)) {
        patientMap.set(data.patientId, {
          patientId: data.patientId,
          patientName: data.patientName,
          currentStep: data.step,
          totalSessions: data.totalSessions,
          overallProgress: data.progressRate,
          lastTrainingDate: data.lastTrainingDate,
          stepData: [data],
        });
      } else {
        const existing = patientMap.get(data.patientId)!;
        existing.stepData.push(data);
        if (data.step > existing.currentStep) {
          existing.currentStep = data.step;
        }
        existing.totalSessions += data.totalSessions;
        if (
          new Date(data.lastTrainingDate) > new Date(existing.lastTrainingDate)
        ) {
          existing.lastTrainingDate = data.lastTrainingDate;
        }
        existing.overallProgress = Math.round(
          existing.stepData.reduce((sum, step) => sum + step.progressRate, 0) /
            existing.stepData.length
        );
      }
    });

    return Array.from(patientMap.values()).sort((a, b) =>
      a.patientName.localeCompare(b.patientName)
    );
  };

  const handlePatientSelect = (patient: PatientSummary) => {
    setSelectedPatient(patient);
    setSelectedStep(1);
  };

  const handleBackToList = () => {
    setSelectedPatient(null);
  };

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

  const getGuardianName = (patientId: string) => {
    const guardianMap: { [key: string]: string } = {
      P001: '김부모',
      P002: '박부모',
      P003: '최부모',
      P004: '홍부모',
      P005: '정부모',
    };
    return guardianMap[patientId] || '보호자';
  };

  const allPatients = getAllPatients();
  const stepData = getCurrentStepData();
  const stepStats = getCurrentStepStats();

  if (selectedPatient) {
    return (
      <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
        <header className="flex h-16 shrink-0 items-center gap-2">
          <div className="flex items-center gap-2 px-4">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/" className="flex items-center gap-2">
                    <Home className="h-4 w-4" />
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href="/training">훈련 상세</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>단계별 요약</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>

        <div className="space-y-6">
          <h1 className="text-3xl font-bold">단계별 요약</h1>

          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={handleBackToList}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              목록으로 돌아가기
            </Button>
          </div>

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

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  참여 환아 수
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {stepStats.totalPatients}명
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  평균 응답 시간
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {stepStats.averageResponseTime}초
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  평균 진척도
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {stepStats.averageProgress}%
                </div>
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
                <div className="text-2xl font-bold">
                  {stepStats.completionRate}%
                </div>
                <Progress value={stepStats.completionRate} className="mt-2" />
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <StepChart stepData={stepData} stepNumber={selectedStep} />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>{selectedStep}단계 훈련 진행 상황</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>번호</TableHead>
                    <TableHead>단계</TableHead>
                    <TableHead>날짜/시간</TableHead>
                    <TableHead>환아명</TableHead>
                    <TableHead>보호자</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {stepData.map((patient, index) => (
                    <TableRow key={patient.patientId}>
                      <TableCell>{index + 1}</TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={`text-xs transition-all duration-300 ${getStepColor(patient.step)} border-none`}
                        >
                          {patient.step}단계
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3 transition-colors duration-300" />
                          <span>{patient.lastTrainingDate}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6 transition-all duration-300">
                            <AvatarImage
                              src=""
                              alt={selectedPatient.patientName}
                            />
                            <AvatarFallback className="bg-muted group-hover:bg-gray-200 transition-colors duration-300">
                              {selectedPatient.patientName.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <h3 className="font-medium truncate transition-colors duration-300">
                            {selectedPatient.patientName}
                          </h3>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm font-medium">
                          {getGuardianName(selectedPatient.patientId)}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
      <header className="flex h-16 shrink-0 items-center gap-2">
        <div className="flex items-center gap-2 px-4">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/" className="flex items-center gap-2">
                  <Home className="h-4 w-4" />
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="/training">훈련 상세</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>단계별 요약</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>

      <div className="space-y-6 p-6">
        <h1 className="text-3xl font-bold">환아 선택</h1>

        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="환아 검색" className="pl-10" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {allPatients.map((patient) => (
            <div
              key={patient.patientId}
              className="group flex items-center gap-3 p-4 rounded-lg border hover:bg-accent transition-all duration-300 cursor-pointer"
              onClick={() => handlePatientSelect(patient)}
            >
              <Avatar className="h-12 w-12 transition-all duration-300">
                <AvatarImage src="" alt={patient.patientName} />
                <AvatarFallback className="bg-muted group-hover:bg-gray-200 transition-colors duration-300">
                  {patient.patientName.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-medium truncate transition-colors duration-300">
                    {patient.patientName}
                  </h3>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <Badge
                    variant="outline"
                    className={`text-xs transition-all duration-300 ${getStepColor(patient.currentStep)} border-none`}
                  >
                    아동
                  </Badge>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground transition-colors duration-300">
                    <User className="h-3 w-3 transition-colors duration-300" />
                    <span>보호자 : {getGuardianName(patient.patientId)}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground transition-colors duration-300">
                    <Clock className="h-3 w-3 transition-colors duration-300" />
                    <span className="text-muted-foreground">
                      {patient.lastTrainingDate}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
