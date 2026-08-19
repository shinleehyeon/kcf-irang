'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search, Plus, SlidersHorizontal } from 'lucide-react';
import { MemberGrid, type Member, type Guardian } from '@/widgets/member-grid';
import {
  AddPatientModal,
  AddGuardianModal,
} from '@/widgets/patient-management';
import { useState, useEffect } from 'react';
import {
  memberData,
  guardianData,
} from '@/widgets/member-grid/model/member-data';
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

const convertApiPatientToMember = (apiPatient: ApiPatient): Member => {
  const birthYear = new Date(apiPatient.birth).getFullYear();
  const currentYear = new Date().getFullYear();
  const age = currentYear - birthYear;

  console.log('Home Dashboard - API 응답 원본 데이터:', apiPatient);

  return {
    id: parseInt(apiPatient.uuid) || Math.random(),
    name: apiPatient.name,
    status: apiPatient.trainStatus === 'active' ? '활성' : '비활성',
    statusColor:
      apiPatient.trainStatus === 'active' ? 'bg-green-500' : 'bg-gray-500',
    age: `${age}세`,
    lastSeen:
      apiPatient.lastTrainingTime && apiPatient.lastTrainingTime !== 'null'
        ? getTimeAgo(new Date(apiPatient.lastTrainingTime))
        : apiPatient.trainingStartDate &&
            apiPatient.trainingStartDate !== 'null'
          ? getTimeAgo(new Date(apiPatient.trainingStartDate))
          : '기록 없음',
    type: 'patient' as const,
    guardian: apiPatient.parent?.name || '보호자 정보 없음',
    phone: apiPatient.parent?.phone || '연락처 없음',
  };
};

const getTimeAgo = (date: Date): string => {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffMins < 60) {
    return diffMins <= 0 ? '활동중' : `${diffMins}분 전`;
  } else if (diffHours < 24) {
    return `${diffHours}시간 전`;
  } else {
    return `${diffDays}일 전`;
  }
};

export function HomeDashboard() {
  const [isPatientModalOpen, setIsPatientModalOpen] = useState(false);
  const [isGuardianModalOpen, setIsGuardianModalOpen] = useState(false);
  const [members, setMembers] = useState<Member[]>(memberData);
  const [guardians, setGuardians] = useState<Guardian[]>(guardianData);
  const [filter, setFilter] = useState<'all' | 'patient' | 'guardian'>('all');
  const [isLoading, setIsLoading] = useState(true);

  const fetchPatients = async () => {
    try {
      setIsLoading(true);
      console.log('Home Dashboard - 환아 목록 API 호출 시작');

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

      console.log('Home Dashboard - API 응답 상태:', response.status);

      if (!response.ok) {
        console.log('Home Dashboard - API 실패, 기본 데이터 사용');
        throw new Error(`API 호출 실패: ${response.status}`);
      }

      const data: ApiResponse = await response.json();
      console.log('Home Dashboard - API 응답 데이터:', data);

      const convertedMembers = data.items.map(convertApiPatientToMember);
      console.log('Home Dashboard - 변환된 멤버 데이터:', convertedMembers);

      setMembers([
        ...convertedMembers,
        ...memberData.filter((m) => m.type === 'guardian'),
      ]);
    } catch (error) {
      console.error('Home Dashboard - 데이터 로딩 오류:', error);
      setMembers(memberData);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);
  const filteredMembers =
    filter === 'all'
      ? members
      : members.filter((member) => member.type === filter);

  const handleAddPatient = () => {
    setIsPatientModalOpen(true);
  };

  const handleAddGuardian = () => {
    setIsGuardianModalOpen(true);
  };

  const handlePatientModalClose = () => {
    setIsPatientModalOpen(false);
  };

  const handleGuardianModalClose = () => {
    setIsGuardianModalOpen(false);
  };

  const calculateAge = (birthDate: string): string => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birth.getDate())
    ) {
      age--;
    }

    return `${age}세`;
  };

  const handlePatientAdd = (newPatient: {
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
  }) => {
    const newMember: Member = {
      id: parseInt(newPatient.uuid) || Date.now(),
      name: newPatient.name,
      status: '활성',
      statusColor: 'bg-green-500',
      age: calculateAge(newPatient.birth),
      lastSeen: '방금 전',
      type: 'patient',
    };

    setMembers([...members, newMember]);
    console.log('새 환아 등록:', newPatient);
    toast.success('환아가 성공적으로 등록되었습니다!');
  };

  const handleGuardianAdd = (newGuardianData: {
    name: string;
    guardianId: string;
    phone: string;
    address: string;
    birthDate: string;
    relationship: string;
  }) => {
    const newGuardian: Guardian = {
      id: Date.now() + 1000,
      ...newGuardianData,
      age: calculateAge(newGuardianData.birthDate),
      registrationDate: new Date().toISOString().split('T')[0],
    };

    const newMember: Member = {
      id: newGuardian.id,
      name: newGuardian.name,
      age: newGuardian.age,
      lastSeen: '방금 전',
      type: 'guardian',
    };

    setGuardians([...guardians, newGuardian]);
    setMembers([...members, newMember]);
    console.log('새 보호자 등록:', newGuardianData);
    toast.success('보호자가 성공적으로 등록되었습니다!');
  };

  return (
    <>
      <div className="flex flex-1 flex-col gap-12 p-4">
        <div className="flex flex-col gap-4">
          <div className="flex items-baseline gap-1">
            <h1 className="text-3xl font-bold">
              {filter === 'patient'
                ? '환아'
                : filter === 'guardian'
                  ? '보호자'
                  : '전체'}
            </h1>
            <span className="text-xl text-muted-foreground ml-2">
              {filter === 'patient'
                ? `${members.filter((m) => m.type === 'patient').length}명`
                : filter === 'guardian'
                  ? `${members.filter((m) => m.type === 'guardian').length}명`
                  : `${members.length}명`}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="검색" className="pl-10" />
            </div>
            <Select
              value={filter}
              onValueChange={(value: 'all' | 'patient' | 'guardian') =>
                setFilter(value)
              }
            >
              <SelectTrigger className="w-30">
                <SlidersHorizontal className="w-2 h-4" />
                <SelectValue placeholder="필터 선택" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">전체</SelectItem>
                <SelectItem value="patient">환아</SelectItem>
                <SelectItem value="guardian">보호자</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">
              {filter === 'patient'
                ? '환아 리스트'
                : filter === 'guardian'
                  ? '보호자 리스트'
                  : '전체 리스트'}
            </h2>
            <div className="flex gap-2">
              <Button onClick={handleAddPatient} variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                환아 등록
              </Button>
              <Button onClick={handleAddGuardian}>
                <Plus className="h-4 w-4 mr-2" />
                보호자 등록
              </Button>
            </div>
          </div>

          {isLoading ? (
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
          ) : (
            <MemberGrid members={filteredMembers} />
          )}
        </div>
      </div>

      <AddPatientModal
        isOpen={isPatientModalOpen}
        onClose={handlePatientModalClose}
        onAdd={handlePatientAdd}
      />

      <AddGuardianModal
        isOpen={isGuardianModalOpen}
        onClose={handleGuardianModalClose}
        onAdd={handleGuardianAdd}
      />
    </>
  );
}
