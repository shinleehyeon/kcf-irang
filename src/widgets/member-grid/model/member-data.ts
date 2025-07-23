export interface Member {
  id: number;
  name: string;
  status?: string;
  statusColor?: string;
  age: string;
  lastSeen: string;
  type: 'patient' | 'guardian';
  guardian?: string; 
  phone?: string;
}

export interface Guardian {
  id: number;
  name: string;
  guardianId: string;
  phone: string;
  address: string;
  birthDate: string;
  relationship: string;
  age: string;
  registrationDate: string;
}

export const memberData: Member[] = [
  {
    id: 1,
    name: '김○○',
    status: '활성',
    statusColor: 'bg-green-500',
    age: '7세',
    lastSeen: '활동중',
    type: 'patient',
    guardian: '김부모',
    phone: '010-1234-5678',
  },
  {
    id: 2,
    name: '홍○○',
    status: '경고',
    statusColor: 'bg-yellow-500',
    age: '5세',
    lastSeen: '1시간 전',
    type: 'patient',
    guardian: '홍부모',
    phone: '010-2345-6789',
  },
  {
    id: 3,
    name: '박○○',
    status: '활성',
    statusColor: 'bg-green-500',
    age: '8세',
    lastSeen: '1시간 전',
    type: 'patient',
    guardian: '박부모',
    phone: '010-3456-7890',
  },
  {
    id: 4,
    name: '최○○',
    status: '활성',
    statusColor: 'bg-green-500',
    age: '6세',
    lastSeen: '1시간 전',
    type: 'patient',
    guardian: '최부모',
    phone: '010-4567-8901',
  },
  {
    id: 5,
    name: '정○○',
    status: '경고',
    statusColor: 'bg-yellow-500',
    age: '9세',
    lastSeen: '1시간 전',
    type: 'patient',
    guardian: '정부모',
    phone: '010-5678-9012',
  },
];

export const guardianData: Guardian[] = [
  {
    id: 101,
    name: '김부모',
    guardianId: 'guardian001',
    phone: '010-1111-2222',
    address: '서울시 강남구 역삼동',
    birthDate: '1985-03-15',
    relationship: '부',
    age: '39세',
    registrationDate: '2023-01-10',
  },
  {
    id: 102,
    name: '홍부모',
    guardianId: 'guardian002',
    phone: '010-3333-4444',
    address: '서울시 송파구 잠실동',
    birthDate: '1987-08-22',
    relationship: '모',
    age: '37세',
    registrationDate: '2023-06-01',
  },
];
