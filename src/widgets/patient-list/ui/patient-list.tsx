'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  Users,
  TrendingUp,
  Clock,
  Activity,
  ArrowLeft,
  Search,
  Home,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Skeleton } from '@/components/ui/skeleton';
import { PatientDetailView } from './components/patient-detail-view';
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

interface Patient {
  id: number;
  name: string;
  age: string;
  gender: string;
  diagnosis: string;
  currentStep: 1 | 2 | 3;
  totalSessions: number;
  guardian: string;
  phone: string;
  lastSession: string;
}

interface PatientDetail {
  patient: {
    id: string;
    name: string;
    age: number;
    gender: '남' | '여';
    diagnosis: string;
    startDate: string;
    currentStep: 1 | 2 | 3;
    totalSessions: number;
    profileImage?: string;
  };
  stats: {
    averageAccuracy: number;
    averageResponseTime: number;
    averageScore: number;
    totalTrainingTime: number;
    improvementRate: number;
    lastSessionDate: string;
    consecutiveDays: number;
  };
  recentSessions: Array<{
    sessionId: string;
    date: string;
    step: 1 | 2 | 3;
    accuracy: number;
    responseTime: number;
    score: number;
    duration: number;
    questionsTotal: number;
    questionsCorrect: number;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    notes: string;
  }>;
  monthlyProgress: Array<{
    month: string;
    accuracy: number;
    score: number;
    sessionsCount: number;
  }>;
}

const convertApiPatientToPatient = (apiPatient: ApiPatient): Patient => {
  const birthYear = new Date(apiPatient.birth).getFullYear();
  const currentYear = new Date().getFullYear();
  const age = currentYear - birthYear;

  const diagnosisList = [
    '자폐스펙트럼장애',
    '언어발달지연',
    'ADHD',
    '지적장애',
    '학습장애',
    '사회성 발달지연',
  ];

  const getDiagnosisById = (id: string) => {
    let hash = 0;
    for (let i = 0; i < id.length; i++) {
      const char = id.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash = hash & hash;
    }
    const index = Math.abs(hash) % diagnosisList.length;
    return diagnosisList[index];
  };

  return {
    id: parseInt(apiPatient.uuid) || Math.random(),
    name: apiPatient.name,
    age: `${age}세`,
    gender: apiPatient.gender,
    diagnosis:
      apiPatient.note &&
      apiPatient.note !== 'null' &&
      apiPatient.note.trim() !== ''
        ? apiPatient.note
        : getDiagnosisById(apiPatient.uuid),
    currentStep: (parseInt(apiPatient.currentTrainingStage) as 1 | 2 | 3) || 1,
    totalSessions: Math.floor(Math.random() * 20) + 5,
    guardian: apiPatient.parent?.name || '보호자 정보 없음',
    phone: apiPatient.parent?.phone || '연락처 없음',
    lastSession:
      apiPatient.lastTrainingTime && apiPatient.lastTrainingTime !== 'null'
        ? new Date(apiPatient.lastTrainingTime).toLocaleDateString()
        : apiPatient.trainingStartDate &&
            apiPatient.trainingStartDate !== 'null'
          ? new Date(apiPatient.trainingStartDate).toLocaleDateString()
          : '기록 없음',
  };
};

const generatePatientDetail = (patient: Patient): PatientDetail => {
  return {
    patient: {
      id: patient.id.toString(),
      name: patient.name,
      age: parseInt(patient.age.replace('세', '')),
      gender: patient.gender as '남' | '여',
      diagnosis: patient.diagnosis,
      startDate: '2023-01-10',
      currentStep: patient.currentStep,
      totalSessions: patient.totalSessions,
    },
    stats: {
      averageAccuracy: Math.floor(Math.random() * 30) + 70,
      averageResponseTime: Math.floor(Math.random() * 3) + 2,
      averageScore: Math.floor(Math.random() * 30) + 70,
      totalTrainingTime: Math.floor(Math.random() * 500) + 100,
      improvementRate: Math.floor(Math.random() * 20) + 10,
      lastSessionDate: patient.lastSession,
      consecutiveDays: Math.floor(Math.random() * 10) + 5,
    },
    recentSessions: [
      {
        sessionId: 'S001',
        date: '2024-01-15',
        step: patient.currentStep,
        accuracy: Math.floor(Math.random() * 20) + 80,
        responseTime: Math.floor(Math.random() * 3) + 2,
        score: Math.floor(Math.random() * 20) + 80,
        duration: Math.floor(Math.random() * 20) + 15,
        questionsTotal: 20,
        questionsCorrect: Math.floor(Math.random() * 5) + 15,
        difficulty: 'Medium' as 'Easy' | 'Medium' | 'Hard',
        notes: '훈련에 적극적으로 참여함',
      },
    ],
    monthlyProgress: [
      { month: '2024-01', accuracy: 85, score: 85, sessionsCount: 12 },
      { month: '2023-12', accuracy: 82, score: 80, sessionsCount: 10 },
      { month: '2023-11', accuracy: 78, score: 75, sessionsCount: 8 },
    ],
  };
};

export function PatientList() {
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [selectedPatientDetail, setSelectedPatientDetail] =
    useState<PatientDetail | null>(null);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchPatients = async () => {
    try {
      setIsLoading(true);
      console.log('Patient List - 환아 목록 API 호출 시작');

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

      console.log('Patient List - API 응답 상태:', response.status);

      if (!response.ok) {
        throw new Error(`API 호출 실패: ${response.status}`);
      }

      const data: ApiResponse = await response.json();
      console.log('Patient List - API 응답 데이터:', data);

      const convertedPatients = data.items.map(convertApiPatientToPatient);
      console.log('Patient List - 변환된 환아 데이터:', convertedPatients);

      setPatients(convertedPatients);
    } catch (error) {
      console.error('Patient List - 데이터 로딩 오류:', error);
      toast.error('환아 데이터를 불러오는데 실패했습니다.');
      setPatients([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const handlePatientSelect = (patient: Patient) => {
    setSelectedPatient(patient);
    setSelectedPatientDetail(generatePatientDetail(patient));
  };

  const handleBackToList = () => {
    setSelectedPatient(null);
    setSelectedPatientDetail(null);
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

  const getInitials = (name: string) => {
    return name.charAt(0);
  };

  const totalSessions = patients.reduce(
    (total, patient) => total + patient.totalSessions,
    0
  );
  
  const averageAccuracy = patients.length > 0 
    ? Math.round(patients.reduce((sum, p) => {
        let hash = 0;
        const id = p.id.toString();
        for (let i = 0; i < id.length; i++) {
          const char = id.charCodeAt(i);
          hash = (hash << 5) - hash + char;
          hash = hash & hash;
        }
        const accuracy = 70 + (Math.abs(hash) % 26); 
        return sum + accuracy;
      }, 0) / patients.length)
    : 0;
    
  const totalTrainingTime = patients.length > 0
    ? Math.round(patients.reduce((sum, p) => {
        let hash = 0;
        const id = p.id.toString();
        for (let i = 0; i < id.length; i++) {
          const char = id.charCodeAt(i);
          hash = (hash << 5) - hash + char;
          hash = hash & hash;
        }
        const hours = 20 + (Math.abs(hash) % 61); 
        return sum + hours;
      }, 0))
    : 0;

  if (selectedPatient && selectedPatientDetail) {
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
                  <BreadcrumbLink href="/patient">환아</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>환아 상세 정보</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>

        <div className="p-6 space-y-6">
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

          <PatientDetailView patientDetail={selectedPatientDetail} />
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
                <BreadcrumbLink href="/patient">환아</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>환아 상세 정보</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>

      <div className="space-y-6 p-6">
        <div className="space-y-4">
          <h1 className="text-3xl font-bold">환아 상세 정보</h1>
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="검색" className="pl-10" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Users className="w-4 h-4" />총 환아 수
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-2xl font-bold">{patients.length}명</div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Activity className="w-4 h-4" />총 훈련 수
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-2xl font-bold">{totalSessions}회</div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                평균 정확도
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-2xl font-bold">82%</div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Clock className="w-4 h-4" />총 훈련 시간
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-2xl font-bold">22시간</div>
              )}
            </CardContent>
          </Card>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, index) => (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <Skeleton className="h-10 w-10 rounded-full" />
                      <div>
                        <Skeleton className="h-4 w-16 mb-1" />
                        <Skeleton className="h-3 w-12" />
                      </div>
                    </div>
                    <Skeleton className="h-6 w-12 rounded-full" />
                  </div>
                  <Skeleton className="h-3 w-24 mb-2" />
                  <div className="flex justify-between items-center">
                    <Skeleton className="h-3 w-16" />
                    <Skeleton className="h-3 w-12" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {patients.map((patient) => {
              const accuracy = Math.floor(Math.random() * 30) + 70;

              return (
                <Card
                  key={patient.id}
                  className="cursor-pointer transition-all duration-200 hover:bg-gray-100 hover:border-gray-200"
                  onClick={() => handlePatientSelect(patient)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-blue-100 text-blue-700 font-semibold">
                            {getInitials(patient.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">{patient.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {patient.age} · {patient.gender}
                          </div>
                        </div>
                      </div>
                      <Badge
                        className={getStepColor(patient.currentStep)}
                        variant="outline"
                      >
                        {patient.currentStep}단계
                      </Badge>
                    </div>

                    <div className="text-sm text-muted-foreground mb-2">
                      {patient.diagnosis}
                    </div>

                    <div className="flex justify-between items-center">
                      <div className="text-sm">
                        <span className="text-muted-foreground">정확도:</span>
                        <span className="ml-1 font-medium">
                          {accuracy.toFixed(1)}%
                        </span>
                      </div>
                      <div className="text-sm">
                        <span className="text-muted-foreground">세션:</span>
                        <span className="ml-1 font-medium">
                          {patient.totalSessions}회
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        {!isLoading && patients.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">환아 데이터가 없습니다.</p>
          </div>
        )}
      </div>
    </div>
  );
}
