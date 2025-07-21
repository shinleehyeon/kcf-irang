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
import { useState } from 'react';
import {
  memberData,
  guardianData,
} from '@/widgets/member-grid/model/member-data';
import { toast } from 'sonner';

export function HomeDashboard() {
  const [isPatientModalOpen, setIsPatientModalOpen] = useState(false);
  const [isGuardianModalOpen, setIsGuardianModalOpen] = useState(false);
  const [members, setMembers] = useState<Member[]>(memberData);
  const [guardians, setGuardians] = useState<Guardian[]>(guardianData);
  const [filter, setFilter] = useState<'all' | 'patient' | 'guardian'>('all');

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
    name: string;
    guardian: string;
    phone: string;
    address: string;
    birthDate: string;
    diagnosis: string;
  }) => {
    const newMember: Member = {
      id: Date.now(),
      name: newPatient.name,
      status: '활성',
      statusColor: 'bg-green-500',
      age: calculateAge(newPatient.birthDate),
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
              <SelectTrigger className="w-25">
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

          <MemberGrid members={filteredMembers} />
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
