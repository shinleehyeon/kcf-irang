'use client';

import { useState, useEffect } from 'react';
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
import { toast } from 'sonner';

interface ApiPatient {
  uuid: string;
  parentId: string;
  parent: {
    uuid: string;
    id: string;
    name: string;
    role: string;
    phone: string;
    createdAt: string;
    updatedAt: string;
  };
  userId: string;
  name: string;
  birth: string;
  gender: string;
  trainStatus: string;
  currentTrainingStage: string;
  lastTrainingTime: string;
  trainingStartDate: string;
  trainingStopDate: string;
  trainingEndDate: string;
  note: string;
  createdAt: string;
  updatedAt: string;
}

interface ApiResponse {
  items: ApiPatient[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
}

interface PatientSummary {
  patientId: string;
  patientName: string;
  currentStep: number;
  totalSessions: number;
  overallProgress: number;
  lastTrainingDate: string;
  stepData: StepTrainingData[];
  guardian?: string;
  phone?: string;
}

const convertApiPatientToSummary = (apiPatient: ApiPatient): PatientSummary => {
  console.log('Step Summary - API 응답 원본 데이터:', apiPatient);

  return {
    patientId: apiPatient.uuid,
    patientName: apiPatient.name,
    currentStep: parseInt(apiPatient.currentTrainingStage) || 1,
    totalSessions: 0,
    overallProgress: 75,
    lastTrainingDate:
      apiPatient.lastTrainingTime && apiPatient.lastTrainingTime !== 'null'
        ? new Date(apiPatient.lastTrainingTime).toLocaleDateString()
        : apiPatient.trainingStartDate &&
            apiPatient.trainingStartDate !== 'null'
          ? new Date(apiPatient.trainingStartDate).toLocaleDateString()
          : '기록 없음',
    stepData: [],
    guardian: apiPatient.parent?.name || '보호자 정보 없음',
    phone: apiPatient.parent?.phone || '연락처 없음',
  };
};

export function StepSummary() {
  const [selectedPatient, setSelectedPatient] = useState<PatientSummary | null>(
    null
  );
  const [selectedStep, setSelectedStep] = useState<1 | 2 | 3>(1);
  const [allPatients, setAllPatients] = useState<PatientSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        setLoading(true);
        console.log('Step Summary - 환아 목록 API 호출 시작');

        const response = await fetch(
          'https://api2.irang.us/users/child/all/1/50',
          {
            method: 'GET',
            headers: {
              Accept: 'application/json',
              'Content-Type': 'application/json',
            },
            credentials: 'include',
          }
        );

        console.log('Step Summary - API 응답 상태:', response.status);

        if (!response.ok) {
          if (response.status === 401) {
            throw new Error('인증이 필요합니다. 로그인 후 다시 시도해주세요.');
          } else if (response.status === 403) {
            throw new Error('권한이 없습니다.');
          } else {
            throw new Error(`API 호출 실패: ${response.status}`);
          }
        }

        const data: ApiResponse = await response.json();
        console.log('Step Summary - API 응답 데이터:', data);

        const patientSummaries = data.items.map(convertApiPatientToSummary);
        console.log('Step Summary - 변환된 환아 데이터:', patientSummaries);

        setAllPatients(patientSummaries);
        setError(null);
      } catch (err) {
        console.error('Step Summary - 환아 목록 로딩 오류:', err);
        if (err instanceof Error) {
          setError(err.message);
          toast.error(err.message);
        } else {
          setError('환아 목록을 불러오는데 실패했습니다.');
          toast.error('환아 목록을 불러오는데 실패했습니다.');
        }
        setAllPatients([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPatients();
  }, []);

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
                  {getCurrentStepStats().totalPatients}명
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
                  {getCurrentStepStats().averageResponseTime}초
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
                  {getCurrentStepStats().averageProgress}%
                </div>
                <Progress
                  value={getCurrentStepStats().averageProgress}
                  className="mt-2"
                />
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
                  {getCurrentStepStats().completionRate}%
                </div>
                <Progress
                  value={getCurrentStepStats().completionRate}
                  className="mt-2"
                />
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <StepChart
              stepData={getCurrentStepData()}
              stepNumber={selectedStep}
            />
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
                  {getCurrentStepData().map((patient, index) => (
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
                          {selectedPatient.guardian}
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

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="p-4 rounded-lg border animate-pulse">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 bg-gray-200 rounded-full"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-20"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-red-600 mb-4">{error}</p>
            <Button onClick={() => window.location.reload()}>다시 시도</Button>
          </div>
        ) : allPatients.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">등록된 환아가 없습니다.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {allPatients.map((patient) => (
              <div
                key={patient.patientId}
                className="group flex items-start gap-3 p-4 rounded-lg border hover:bg-accent transition-all duration-300 cursor-pointer"
                onClick={() => handlePatientSelect(patient)}
              >
                <Avatar className="h-12 w-12 flex-shrink-0 transition-all duration-300">
                  <AvatarImage src="" alt={patient.patientName} />
                  <AvatarFallback className="bg-muted group-hover:bg-gray-200 transition-colors duration-300">
                    {patient.patientName.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-medium truncate transition-colors duration-300">
                      {patient.patientName}
                    </h3>
                    <Badge
                      variant="outline"
                      className={`text-xs transition-all duration-300 ${getStepColor(patient.currentStep)} border-none flex-shrink-0`}
                    >
                      {patient.currentStep}단계
                    </Badge>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <User className="h-3 w-3 flex-shrink-0" />
                      <span className="truncate">{patient.guardian}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3 flex-shrink-0" />
                      <span className="truncate">
                        {patient.lastTrainingDate}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
