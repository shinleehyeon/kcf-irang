'use client';

import React, { useState } from 'react';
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
import {
  patientsData,
  patientDetailsData,
  Patient,
  PatientDetail,
} from '../model/patient-data';
import { PatientDetailView } from './components/patient-detail-view';

export function PatientList() {
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [selectedPatientDetail, setSelectedPatientDetail] =
    useState<PatientDetail | null>(null);

  const handlePatientSelect = (patient: Patient) => {
    setSelectedPatient(patient);
    setSelectedPatientDetail(patientDetailsData[patient.id]);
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
            <h1 className="text-3xl font-bold">
              {selectedPatient.name} 상세 정보
            </h1>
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
              <div className="text-2xl font-bold">{patientsData.length}명</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Activity className="w-4 h-4" />총 훈련 수
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {patientsData.reduce(
                  (total, patient) => total + patient.totalSessions,
                  0
                )}
                회
              </div>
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
              <div className="text-2xl font-bold">
                {Math.round(
                  Object.values(patientDetailsData).reduce(
                    (total, detail) => total + detail.stats.averageAccuracy,
                    0
                  ) / Object.values(patientDetailsData).length
                )}
                %
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Clock className="w-4 h-4" />총 훈련 시간
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {Math.round(
                  Object.values(patientDetailsData).reduce(
                    (total, detail) => total + detail.stats.totalTrainingTime,
                    0
                  ) / 60
                )}
                시간
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {patientsData.map((patient) => {
            const patientDetail = patientDetailsData[patient.id];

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
                          {patient.age}세 · {patient.gender}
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
                        {patientDetail?.stats.averageAccuracy.toFixed(1)}%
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
      </div>
    </div>
  );
}
