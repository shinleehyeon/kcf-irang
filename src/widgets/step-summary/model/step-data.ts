// 단계별 훈련 데이터 타입 정의
export interface StepTrainingData {
  patientId: string;
  patientName: string;
  step: 1 | 2 | 3;
  sessions: {
    date: string;
    score: number;
    duration: number; // 분 단위
    accuracy: number; // 정확도 %
    improvement: number; // 개선도 점수
  }[];
  averageScore: number;
  averageAccuracy: number; // 평균 정확도 %
  totalSessions: number;
  progressRate: number; // 진척도 %
  lastTrainingDate: string;
}

// 1단계 훈련 데이터
export const step1Data: StepTrainingData[] = [
  {
    patientId: 'P001',
    patientName: '김○○',
    step: 1,
    sessions: [
      { date: '2024-01-15', score: 65, duration: 25, accuracy: 70, improvement: 5 },
      { date: '2024-01-22', score: 72, duration: 23, accuracy: 75, improvement: 7 },
      { date: '2024-01-29', score: 78, duration: 20, accuracy: 82, improvement: 6 },
      { date: '2024-02-05', score: 85, duration: 18, accuracy: 88, improvement: 7 },
      { date: '2024-02-12', score: 82, duration: 22, accuracy: 85, improvement: -3 },
      { date: '2024-02-19', score: 88, duration: 17, accuracy: 91, improvement: 6 },
    ],
    averageScore: 78.3,
    averageAccuracy: 81.8,
    totalSessions: 6,
    progressRate: 88,
    lastTrainingDate: '2024-02-19',
  },
  {
    patientId: 'P002',
    patientName: '박○○',
    step: 1,
    sessions: [
      { date: '2024-01-16', score: 45, duration: 30, accuracy: 52, improvement: 3 },
      { date: '2024-01-23', score: 52, duration: 28, accuracy: 58, improvement: 7 },
      { date: '2024-01-30', score: 48, duration: 32, accuracy: 55, improvement: -4 },
      { date: '2024-02-06', score: 58, duration: 25, accuracy: 65, improvement: 10 },
      { date: '2024-02-13', score: 62, duration: 24, accuracy: 68, improvement: 4 },
    ],
    averageScore: 53,
    averageAccuracy: 59.6,
    totalSessions: 5,
    progressRate: 62,
    lastTrainingDate: '2024-02-13',
  },
  {
    patientId: 'P003',
    patientName: '최○○',
    step: 1,
    sessions: [
      { date: '2024-01-17', score: 35, duration: 35, accuracy: 42, improvement: 2 },
      { date: '2024-01-24', score: 42, duration: 33, accuracy: 48, improvement: 7 },
      { date: '2024-01-31', score: 38, duration: 36, accuracy: 45, improvement: -4 },
      { date: '2024-02-07', score: 45, duration: 30, accuracy: 52, improvement: 7 },
    ],
    averageScore: 40,
    averageAccuracy: 46.8,
    totalSessions: 4,
    progressRate: 45,
    lastTrainingDate: '2024-02-07',
  },
];

// 2단계 훈련 데이터
export const step2Data: StepTrainingData[] = [
  {
    patientId: 'P001',
    patientName: '김○○',
    step: 2,
    sessions: [
      { date: '2024-02-26', score: 75, duration: 30, accuracy: 78, improvement: 5 },
      { date: '2024-03-05', score: 82, duration: 28, accuracy: 85, improvement: 7 },
      { date: '2024-03-12', score: 88, duration: 25, accuracy: 90, improvement: 6 },
      { date: '2024-03-19', score: 85, duration: 27, accuracy: 88, improvement: -3 },
      { date: '2024-03-26', score: 92, duration: 22, accuracy: 94, improvement: 7 },
    ],
    averageScore: 84.4,
    averageAccuracy: 87,
    totalSessions: 5,
    progressRate: 92,
    lastTrainingDate: '2024-03-26',
  },
  {
    patientId: 'P004',
    patientName: '홍○○',
    step: 2,
    sessions: [
      { date: '2024-02-20', score: 68, duration: 32, accuracy: 72, improvement: 4 },
      { date: '2024-02-27', score: 75, duration: 30, accuracy: 78, improvement: 7 },
      { date: '2024-03-06', score: 72, duration: 31, accuracy: 75, improvement: -3 },
      { date: '2024-03-13', score: 80, duration: 28, accuracy: 82, improvement: 8 },
      { date: '2024-03-20', score: 85, duration: 26, accuracy: 87, improvement: 5 },
      { date: '2024-03-27', score: 88, duration: 24, accuracy: 90, improvement: 3 },
    ],
    averageScore: 78,
    averageAccuracy: 80.7,
    totalSessions: 6,
    progressRate: 88,
    lastTrainingDate: '2024-03-27',
  },
  {
    patientId: 'P002',
    patientName: '박○○',
    step: 2,
    sessions: [
      { date: '2024-02-20', score: 55, duration: 35, accuracy: 58, improvement: 3 },
      { date: '2024-02-27', score: 62, duration: 33, accuracy: 65, improvement: 7 },
      { date: '2024-03-06', score: 58, duration: 34, accuracy: 62, improvement: -4 },
      { date: '2024-03-13', score: 68, duration: 30, accuracy: 70, improvement: 10 },
    ],
    averageScore: 60.8,
    averageAccuracy: 63.8,
    totalSessions: 4,
    progressRate: 68,
    lastTrainingDate: '2024-03-13',
  },
];

// 3단계 훈련 데이터
export const step3Data: StepTrainingData[] = [
  {
    patientId: 'P001',
    patientName: '김○○',
    step: 3,
    sessions: [
      { date: '2024-04-02', score: 85, duration: 35, accuracy: 88, improvement: 4 },
      { date: '2024-04-09', score: 90, duration: 32, accuracy: 92, improvement: 5 },
      { date: '2024-04-16', score: 88, duration: 33, accuracy: 90, improvement: -2 },
      { date: '2024-04-23', score: 95, duration: 30, accuracy: 96, improvement: 7 },
    ],
    averageScore: 89.5,
    averageAccuracy: 91.5,
    totalSessions: 4,
    progressRate: 95,
    lastTrainingDate: '2024-04-23',
  },
  {
    patientId: 'P005',
    patientName: '정○○',
    step: 3,
    sessions: [
      { date: '2024-04-03', score: 72, duration: 38, accuracy: 75, improvement: 3 },
      { date: '2024-04-10', score: 78, duration: 35, accuracy: 80, improvement: 6 },
      { date: '2024-04-17', score: 75, duration: 37, accuracy: 78, improvement: -3 },
      { date: '2024-04-24', score: 82, duration: 33, accuracy: 85, improvement: 7 },
      { date: '2024-05-01', score: 85, duration: 31, accuracy: 87, improvement: 3 },
    ],
    averageScore: 78.4,
    averageAccuracy: 81,
    totalSessions: 5,
    progressRate: 85,
    lastTrainingDate: '2024-05-01',
  },
  {
    patientId: 'P004',
    patientName: '홍○○',
    step: 3,
    sessions: [
      { date: '2024-04-04', score: 82, duration: 36, accuracy: 85, improvement: 4 },
      { date: '2024-04-11', score: 88, duration: 34, accuracy: 90, improvement: 6 },
      { date: '2024-04-18', score: 92, duration: 32, accuracy: 94, improvement: 4 },
    ],
    averageScore: 87.3,
    averageAccuracy: 89.7,
    totalSessions: 3,
    progressRate: 92,
    lastTrainingDate: '2024-04-18',
  },
];

// 단계별 통계 데이터
export const stepStatistics = {
  step1: {
    totalPatients: step1Data.length,
    averageScore: 57.1,
    averageAccuracy: 61.7, // 1단계 평균 정확도
    averageProgress: 65,
    completionRate: 67, // 1단계 완료율
  },
  step2: {
    totalPatients: step2Data.length,
    averageScore: 74.4,
    averageAccuracy: 78.3, // 2단계 평균 정확도
    averageProgress: 81.3,
    completionRate: 83, // 2단계 완료율
  },
  step3: {
    totalPatients: step3Data.length,
    averageScore: 85.1,
    averageAccuracy: 88.7, // 3단계 평균 정확도
    averageProgress: 90.7,
    completionRate: 90, // 3단계 완료율
  },
}; 