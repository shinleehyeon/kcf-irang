// 환아 기본 정보
export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: '남' | '여';
  diagnosis: string;
  startDate: string;
  currentStep: 1 | 2 | 3;
  totalSessions: number;
  profileImage?: string;
}

// 훈련 세션 정보
export interface TrainingSession {
  sessionId: string;
  date: string;
  step: 1 | 2 | 3;
  accuracy: number;
  responseTime: number;
  score: number;
  duration: number; // 분
  questionsTotal: number;
  questionsCorrect: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  notes: string;
}

// 환아별 통계
export interface PatientStats {
  averageAccuracy: number;
  averageResponseTime: number;
  averageScore: number;
  totalTrainingTime: number; // 분
  improvementRate: number; // %
  lastSessionDate: string;
  consecutiveDays: number;
}

// 월별 진행도
export interface MonthlyProgress {
  month: string;
  accuracy: number;
  score: number;
  sessionsCount: number;
}

// 환아별 상세 데이터
export interface PatientDetail {
  patient: Patient;
  stats: PatientStats;
  recentSessions: TrainingSession[];
  monthlyProgress: MonthlyProgress[];
}

// 샘플 환아 데이터
export const patientsData: Patient[] = [
  {
    id: 'P001',
    name: '김○○',
    age: 8,
    gender: '남',
    diagnosis: '언어발달지연',
    startDate: '2024-01-15',
    currentStep: 2,
    totalSessions: 45,
  },
  {
    id: 'P002',
    name: '박○○',
    age: 7,
    gender: '여',
    diagnosis: '자폐스펙트럼장애',
    startDate: '2024-02-01',
    currentStep: 1,
    totalSessions: 32,
  },
  {
    id: 'P003',
    name: '최○○',
    age: 9,
    gender: '남',
    diagnosis: '지적장애',
    startDate: '2024-01-20',
    currentStep: 1,
    totalSessions: 28,
  },
  {
    id: 'P004',
    name: '홍○○',
    age: 10,
    gender: '여',
    diagnosis: '학습장애',
    startDate: '2023-11-10',
    currentStep: 3,
    totalSessions: 67,
  },
  {
    id: 'P005',
    name: '정○○',
    age: 6,
    gender: '남',
    diagnosis: '언어발달지연',
    startDate: '2024-03-05',
    currentStep: 2,
    totalSessions: 24,
  },
];

// 환아별 상세 훈련 데이터
export const patientDetailsData: Record<string, PatientDetail> = {
  P001: {
    patient: patientsData[0],
    stats: {
      averageAccuracy: 87.5,
      averageResponseTime: 2.8,
      averageScore: 89.2,
      totalTrainingTime: 675, // 45세션 × 15분
      improvementRate: 23.5,
      lastSessionDate: '2024-12-14',
      consecutiveDays: 12,
    },
    recentSessions: [
      {
        sessionId: 'S001-45',
        date: '2024-12-14',
        step: 2,
        accuracy: 92,
        responseTime: 2.3,
        score: 94,
        duration: 18,
        questionsTotal: 20,
        questionsCorrect: 18,
        difficulty: 'Medium',
        notes: '집중력이 향상되었으며, 복잡한 문제도 차분히 해결함',
      },
      {
        sessionId: 'S001-44',
        date: '2024-12-12',
        step: 2,
        accuracy: 88,
        responseTime: 2.9,
        score: 87,
        duration: 15,
        questionsTotal: 18,
        questionsCorrect: 16,
        difficulty: 'Medium',
        notes: '평소보다 약간 산만했지만 전반적으로 양호함',
      },
      {
        sessionId: 'S001-43',
        date: '2024-12-10',
        step: 2,
        accuracy: 85,
        responseTime: 3.1,
        score: 82,
        duration: 16,
        questionsTotal: 17,
        questionsCorrect: 14,
        difficulty: 'Medium',
        notes: '감정 인식 문제에서 좋은 성과를 보임',
      },
    ],
    monthlyProgress: [
      { month: '8월', accuracy: 72, score: 75, sessionsCount: 8 },
      { month: '9월', accuracy: 78, score: 81, sessionsCount: 9 },
      { month: '10월', accuracy: 82, score: 85, sessionsCount: 10 },
      { month: '11월', accuracy: 85, score: 88, sessionsCount: 11 },
      { month: '12월', accuracy: 89, score: 91, sessionsCount: 7 },
    ],
  },
  P002: {
    patient: patientsData[1],
    stats: {
      averageAccuracy: 68.2,
      averageResponseTime: 4.5,
      averageScore: 71.8,
      totalTrainingTime: 480, // 32세션 × 15분
      improvementRate: 18.7,
      lastSessionDate: '2024-12-13',
      consecutiveDays: 8,
    },
    recentSessions: [
      {
        sessionId: 'S002-32',
        date: '2024-12-13',
        step: 1,
        accuracy: 75,
        responseTime: 3.8,
        score: 78,
        duration: 12,
        questionsTotal: 12,
        questionsCorrect: 9,
        difficulty: 'Easy',
        notes: '기초 표정 인식에서 꾸준한 개선을 보임',
      },
      {
        sessionId: 'S002-31',
        date: '2024-12-11',
        step: 1,
        accuracy: 70,
        responseTime: 4.2,
        score: 72,
        duration: 13,
        questionsTotal: 10,
        questionsCorrect: 7,
        difficulty: 'Easy',
        notes: '반응 시간이 단축되고 있음',
      },
    ],
    monthlyProgress: [
      { month: '8월', accuracy: 58, score: 62, sessionsCount: 6 },
      { month: '9월', accuracy: 62, score: 65, sessionsCount: 7 },
      { month: '10월', accuracy: 66, score: 69, sessionsCount: 8 },
      { month: '11월', accuracy: 70, score: 73, sessionsCount: 8 },
      { month: '12월', accuracy: 73, score: 76, sessionsCount: 3 },
    ],
  },
  P003: {
    patient: patientsData[2],
    stats: {
      averageAccuracy: 52.4,
      averageResponseTime: 6.2,
      averageScore: 58.3,
      totalTrainingTime: 420, // 28세션 × 15분
      improvementRate: 15.2,
      lastSessionDate: '2024-12-12',
      consecutiveDays: 5,
    },
    recentSessions: [
      {
        sessionId: 'S003-28',
        date: '2024-12-12',
        step: 1,
        accuracy: 58,
        responseTime: 5.8,
        score: 62,
        duration: 14,
        questionsTotal: 8,
        questionsCorrect: 5,
        difficulty: 'Easy',
        notes: '어려움을 겪고 있으나 포기하지 않고 끝까지 시도함',
      },
    ],
    monthlyProgress: [
      { month: '8월', accuracy: 45, score: 48, sessionsCount: 5 },
      { month: '9월', accuracy: 48, score: 52, sessionsCount: 6 },
      { month: '10월', accuracy: 51, score: 55, sessionsCount: 7 },
      { month: '11월', accuracy: 54, score: 59, sessionsCount: 7 },
      { month: '12월', accuracy: 57, score: 61, sessionsCount: 3 },
    ],
  },
  P004: {
    patient: patientsData[3],
    stats: {
      averageAccuracy: 94.2,
      averageResponseTime: 1.8,
      averageScore: 96.1,
      totalTrainingTime: 1005, // 67세션 × 15분
      improvementRate: 28.9,
      lastSessionDate: '2024-12-15',
      consecutiveDays: 15,
    },
    recentSessions: [
      {
        sessionId: 'S004-67',
        date: '2024-12-15',
        step: 3,
        accuracy: 96,
        responseTime: 1.6,
        score: 98,
        duration: 20,
        questionsTotal: 25,
        questionsCorrect: 24,
        difficulty: 'Hard',
        notes: '고급 단계에서 탁월한 성과, 복합적 사고 능력 향상',
      },
    ],
    monthlyProgress: [
      { month: '8월', accuracy: 88, score: 90, sessionsCount: 12 },
      { month: '9월', accuracy: 91, score: 93, sessionsCount: 13 },
      { month: '10월', accuracy: 93, score: 95, sessionsCount: 14 },
      { month: '11월', accuracy: 95, score: 97, sessionsCount: 15 },
      { month: '12월', accuracy: 96, score: 98, sessionsCount: 13 },
    ],
  },
  P005: {
    patient: patientsData[4],
    stats: {
      averageAccuracy: 76.8,
      averageResponseTime: 3.6,
      averageScore: 79.2,
      totalTrainingTime: 360, // 24세션 × 15분
      improvementRate: 21.3,
      lastSessionDate: '2024-12-13',
      consecutiveDays: 9,
    },
    recentSessions: [
      {
        sessionId: 'S005-24',
        date: '2024-12-13',
        step: 2,
        accuracy: 82,
        responseTime: 3.2,
        score: 84,
        duration: 17,
        questionsTotal: 16,
        questionsCorrect: 13,
        difficulty: 'Medium',
        notes: '중급 단계에서 안정적 성과, 지속적인 발전 필요',
      },
    ],
    monthlyProgress: [
      { month: '9월', accuracy: 65, score: 68, sessionsCount: 4 },
      { month: '10월', accuracy: 72, score: 75, sessionsCount: 6 },
      { month: '11월', accuracy: 78, score: 81, sessionsCount: 8 },
      { month: '12월', accuracy: 81, score: 83, sessionsCount: 6 },
    ],
  },
}; 