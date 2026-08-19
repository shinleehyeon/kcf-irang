'use client';

import { useState, useEffect } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { User, Clock } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { type Member, memberData } from '../model/member-data';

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

  console.log('Member Grid - API 응답 원본 데이터:', apiPatient);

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

interface MemberCardProps {
  member: Member;
}

interface MemberGridProps {
  members?: Member[];
}

function MemberCard({ member }: MemberCardProps) {
  const router = useRouter();

  const handleCardClick = () => {
    router.push('/patient/manage');
  };

  return (
    <div
      className="group flex items-center gap-3 p-4 rounded-lg border hover:bg-accent  transition-all duration-300 cursor-pointer"
      onClick={handleCardClick}
    >
      <Avatar className="h-12 w-12 transition-all duration-300">
        <AvatarImage src="" alt={member.name} />
        <AvatarFallback className="bg-muted group-hover:bg-gray-200 transition-colors duration-300">
          {member.name.slice(0, 2)}
        </AvatarFallback>
      </Avatar>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="font-medium truncate transition-colors duration-300">
            {member.name}
          </h3>
        </div>
        <div className="flex items-center gap-2 mt-1">
          <Badge
            variant="outline"
            className={`text-xs transition-all duration-300 ${
              member.type === 'patient'
                ? 'bg-blue-50 text-blue-700 border-none'
                : 'bg-purple-50 text-purple-700 border-none'
            }`}
          >
            {member.type === 'patient' ? '아동' : '부모'}
          </Badge>
          {member.status && (
            <Badge
              variant="secondary"
              className={`text-xs transition-all duration-300 ${
                member.status === '활성'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-yellow-100 text-yellow-700'
              }`}
            >
              {member.status}
            </Badge>
          )}
          <div className="flex items-center gap-1 text-xs text-muted-foreground transition-colors duration-300">
            <User className="h-3 w-3 transition-colors duration-300" />
            <span>{member.age}</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foregrounds transition-colors duration-300">
            <Clock className="h-3 w-3 transition-colors duration-30 text-muted-foreground" />
            <span className="text-muted-foreground">{member.lastSeen}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MemberGrid({ members: propMembers }: MemberGridProps) {
  const [members, setMembers] = useState<Member[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchMembers = async () => {
    try {
      setIsLoading(true);
      console.log('Member Grid - 환아 목록 API 호출 시작');

      const response = await fetch(
        'https://api2.irang.us/users/child/all/1/20',
        {
          method: 'GET',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          credentials: 'include',
        }
      );

      console.log('Member Grid - API 응답 상태:', response.status);

      if (!response.ok) {
        if (response.status === 401) {
          console.log('Member Grid - 인증 필요, 기본 데이터 사용');
        } else if (response.status === 403) {
          console.log('Member Grid - 권한 없음, 기본 데이터 사용');
        } else {
          console.log('Member Grid - API 실패, 기본 데이터 사용');
        }
        throw new Error(`API 호출 실패: ${response.status}`);
      }

      const data: ApiResponse = await response.json();
      console.log('Member Grid - API 응답 데이터:', data);

      const convertedMembers = data.items.map(convertApiPatientToMember);
      console.log('Member Grid - 변환된 멤버 데이터:', convertedMembers);

      setMembers(convertedMembers);
    } catch (error) {
      console.error('Member Grid - 데이터 로딩 오류:', error);
      setMembers(propMembers || memberData);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (propMembers) {
      setMembers(propMembers);
      setIsLoading(false);
    } else {
      fetchMembers();
    }
  }, [propMembers]);

  if (isLoading) {
    return (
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
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {members.map((member) => (
        <MemberCard key={member.id} member={member} />
      ))}
    </div>
  );
}
