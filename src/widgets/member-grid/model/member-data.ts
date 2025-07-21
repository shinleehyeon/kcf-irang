export interface Member {
  id: number;
  name: string;
  status?: string;
  statusColor?: string;
  age: string;
  lastSeen: string;
  type: 'patient' | 'guardian';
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
  },
  {
    id: 2,
    name: '홍○○',
    status: '경고',
    statusColor: 'bg-yellow-500',
    age: '5세',
    lastSeen: '1시간 전',
    type: 'patient',
  },
  {
    id: 3,
    name: '박○○',
    status: '활성',
    statusColor: 'bg-green-500',
    age: '8세',
    lastSeen: '1시간 전',
    type: 'patient',
  },
  {
    id: 4,
    name: '최○○',
    status: '활성',
    statusColor: 'bg-green-500',
    age: '6세',
    lastSeen: '1시간 전',
    type: 'patient',
  },
  {
    id: 5,
    name: '정○○',
    status: '경고',
    statusColor: 'bg-yellow-500',
    age: '9세',
    lastSeen: '1시간 전',
    type: 'patient',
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
    name: '홍어머니',
    guardianId: 'guardian002',
    phone: '010-3333-4444',
    address: '서울시 송파구 잠실동',
    birthDate: '1987-08-22',
    relationship: '모',
    age: '37세',
    registrationDate: '2023-06-01',
  },
];
