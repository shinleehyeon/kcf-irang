export interface Patient {
    id: number
    name: string
    age: string
    status: "활성" | "경고" | "비활성"
    diagnosis: string
    lastSession: string
    currentStep: 1 | 2 | 3
    guardian: string
    phone: string
    address: string
    birthDate: string
    registrationDate: string
    notes?: string
  }
  
  export const patientData: Patient[] = [
    {
      id: 1,
      name: "김○○",
      age: "7세",
      status: "활성",
      diagnosis: "자폐스펙트럼장애",
      lastSession: "2024-01-15",
      currentStep: 3,
      guardian: "최○○",
      phone: "010-1234-5678",
      address: "서울시 강남구 역삼동",
      birthDate: "2017-03-15",
      registrationDate: "2023-01-10",
      notes: "사회성 훈련에 적극적으로 참여하며 눈에 띄는 발전을 보이고 있음"
    },
    {
      id: 2,
      name: "홍○○",
      age: "5세",
      status: "경고",
      diagnosis: "자폐스펙트럼장애",
      lastSession: "2024-01-10",
      currentStep: 2,
      guardian: "홍○○",
      phone: "010-2345-6789",
      address: "서울시 송파구 잠실동",
      birthDate: "2019-08-22",
      registrationDate: "2023-06-01",
      notes: "최근 훈련 참여도가 낮아졌으며 보호자와 상담 필요"
    },
    {
      id: 3,
      name: "박○○",
      age: "8세",
      status: "활성",
      diagnosis: "ADHD",
      lastSession: "2024-01-14",
      currentStep: 3,
      guardian: "박○○",
      phone: "010-3456-7890",
      address: "서울시 마포구 상암동",
      birthDate: "2016-11-03",
      registrationDate: "2022-09-15",
      notes: "집중력 향상 프로그램에서 우수한 성과를 보이고 있음"
    },
    {
      id: 4,
      name: "최○○",
      age: "6세",
      status: "활성",
      diagnosis: "자폐스펙트럼장애",
      lastSession: "2024-01-12",
      currentStep: 2,
      guardian: "최○○",
      phone: "010-4567-8901",
      address: "서울시 노원구 상계동",
      birthDate: "2018-05-17",
      registrationDate: "2023-03-20",
      notes: "장기간 훈련 불참으로 진행률 저조, 재참여 독려 필요",
    },
    {
      id: 5,
      name: "정○○",
      age: "9세",
      status: "비활성",
      diagnosis: "언어발달지연",
      lastSession: "2023-12-20",
      currentStep: 1,
      guardian: "정○○",
      phone: "010-5678-9012",
      address: "서울시 성북구 정릉동",
      birthDate: "2015-01-28",
      registrationDate: "2022-11-05",
      notes: "장기간 훈련 불참으로 진행률 저조, 재참여 독려 필요"
    }
  ]