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
    responseTime: number; // 선지 선택까지 걸린 시간 (초)
    improvement: number; // 개선도 점수
  }[];
  averageScore: number;
  averageAccuracy: number; // 평균 정확도 %
  averageResponseTime: number; // 평균 반응 시간 (초)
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
      { date: '2024-01-15', score: 65, duration: 25, accuracy: 70, responseTime: 4.2, improvement: 5 },
      { date: '2024-01-22', score: 72, duration: 23, accuracy: 75, responseTime: 3.8, improvement: 7 },
      { date: '2024-01-29', score: 78, duration: 20, accuracy: 82, responseTime: 3.5, improvement: 6 },
      { date: '2024-02-05', score: 85, duration: 18, accuracy: 88, responseTime: 3.1, improvement: 7 },
      { date: '2024-02-12', score: 82, duration: 22, accuracy: 85, responseTime: 3.4, improvement: -3 },
      { date: '2024-02-19', score: 88, duration: 17, accuracy: 91, responseTime: 2.9, improvement: 6 },
    ],
    averageScore: 78.3,
    averageAccuracy: 81.8,
    averageResponseTime: 3.5,
    totalSessions: 6,
    progressRate: 88,
    lastTrainingDate: '2024-02-19',
  },
  {
    patientId: 'P002',
    patientName: '박○○',
    step: 1,
    sessions: [
      { date: '2024-01-16', score: 45, duration: 30, accuracy: 52, responseTime: 6.8, improvement: 3 },
      { date: '2024-01-23', score: 52, duration: 28, accuracy: 58, responseTime: 6.2, improvement: 7 },
      { date: '2024-01-30', score: 48, duration: 32, accuracy: 55, responseTime: 6.5, improvement: -4 },
      { date: '2024-02-06', score: 58, duration: 25, accuracy: 65, responseTime: 5.8, improvement: 10 },
      { date: '2024-02-13', score: 62, duration: 24, accuracy: 68, responseTime: 5.4, improvement: 4 },
    ],
    averageScore: 53,
    averageAccuracy: 59.6,
    averageResponseTime: 6.1,
    totalSessions: 5,
    progressRate: 62,
    lastTrainingDate: '2024-02-13',
  },
  {
    patientId: 'P003',
    patientName: '최○○',
    step: 1,
    sessions: [
      { date: '2024-01-17', score: 35, duration: 35, accuracy: 42, responseTime: 8.2, improvement: 2 },
      { date: '2024-01-24', score: 42, duration: 33, accuracy: 48, responseTime: 7.5, improvement: 7 },
      { date: '2024-01-31', score: 38, duration: 36, accuracy: 45, responseTime: 7.8, improvement: -4 },
      { date: '2024-02-07', score: 45, duration: 30, accuracy: 52, responseTime: 7.1, improvement: 7 },
    ],
    averageScore: 40,
    averageAccuracy: 46.8,
    averageResponseTime: 7.7,
    totalSessions: 4,
    progressRate: 45,
    lastTrainingDate: '2024-02-07',
  },
  {
    patientId: 'P004',
    patientName: '홍○○',
    step: 1,
    sessions: [
      { date: '2024-01-18', score: 58, duration: 28, accuracy: 62, responseTime: 5.1, improvement: 4 },
      { date: '2024-01-25', score: 65, duration: 26, accuracy: 68, responseTime: 4.7, improvement: 6 },
      { date: '2024-02-01', score: 61, duration: 29, accuracy: 64, responseTime: 4.9, improvement: -4 },
      { date: '2024-02-08', score: 72, duration: 24, accuracy: 75, responseTime: 4.3, improvement: 11 },
      { date: '2024-02-15', score: 68, duration: 27, accuracy: 71, responseTime: 4.5, improvement: -4 },
    ],
    averageScore: 64.8,
    averageAccuracy: 68,
    averageResponseTime: 4.7,
    totalSessions: 5,
    progressRate: 72,
    lastTrainingDate: '2024-02-15',
  },
  {
    patientId: 'P005',
    patientName: '정○○',
    step: 1,
    sessions: [
      { date: '2024-01-19', score: 40, duration: 33, accuracy: 45, responseTime: 7.8, improvement: 2 },
      { date: '2024-01-26', score: 48, duration: 31, accuracy: 52, responseTime: 7.2, improvement: 8 },
      { date: '2024-02-02', score: 44, duration: 34, accuracy: 48, responseTime: 7.5, improvement: -4 },
      { date: '2024-02-09', score: 55, duration: 29, accuracy: 58, responseTime: 6.8, improvement: 11 },
      { date: '2024-02-16', score: 52, duration: 30, accuracy: 56, responseTime: 7.0, improvement: -3 },
    ],
    averageScore: 47.8,
    averageAccuracy: 51.8,
    averageResponseTime: 7.3,
    totalSessions: 5,
    progressRate: 55,
    lastTrainingDate: '2024-02-16',
  },
];

// 2단계 훈련 데이터
export const step2Data: StepTrainingData[] = [
  {
    patientId: 'P001',
    patientName: '김○○',
    step: 2,
    sessions: [
      { date: '2024-02-26', score: 75, duration: 30, accuracy: 78, responseTime: 3.2, improvement: 5 },
      { date: '2024-03-05', score: 82, duration: 28, accuracy: 85, responseTime: 2.8, improvement: 7 },
      { date: '2024-03-12', score: 88, duration: 25, accuracy: 90, responseTime: 2.5, improvement: 6 },
      { date: '2024-03-19', score: 85, duration: 27, accuracy: 88, responseTime: 2.7, improvement: -3 },
      { date: '2024-03-26', score: 92, duration: 22, accuracy: 94, responseTime: 2.3, improvement: 7 },
    ],
    averageScore: 84.4,
    averageAccuracy: 87,
    averageResponseTime: 2.7,
    totalSessions: 5,
    progressRate: 92,
    lastTrainingDate: '2024-03-26',
  },
  {
    patientId: 'P002',
    patientName: '박○○',
    step: 2,
    sessions: [
      { date: '2024-02-20', score: 55, duration: 35, accuracy: 58, responseTime: 5.8, improvement: 3 },
      { date: '2024-02-27', score: 62, duration: 33, accuracy: 65, responseTime: 5.2, improvement: 7 },
      { date: '2024-03-06', score: 58, duration: 34, accuracy: 62, responseTime: 5.5, improvement: -4 },
      { date: '2024-03-13', score: 68, duration: 30, accuracy: 70, responseTime: 4.8, improvement: 10 },
      { date: '2024-03-20', score: 72, duration: 28, accuracy: 74, responseTime: 4.5, improvement: 4 },
    ],
    averageScore: 63,
    averageAccuracy: 65.8,
    averageResponseTime: 5.2,
    totalSessions: 5,
    progressRate: 72,
    lastTrainingDate: '2024-03-20',
  },
  {
    patientId: 'P003',
    patientName: '최○○',
    step: 2,
    sessions: [
      { date: '2024-02-14', score: 48, duration: 36, accuracy: 52, responseTime: 7.2, improvement: 3 },
      { date: '2024-02-21', score: 55, duration: 34, accuracy: 58, responseTime: 6.8, improvement: 6 },
      { date: '2024-02-28', score: 52, duration: 35, accuracy: 55, responseTime: 7.0, improvement: -3 },
      { date: '2024-03-07', score: 62, duration: 32, accuracy: 65, responseTime: 6.3, improvement: 10 },
      { date: '2024-03-14', score: 58, duration: 33, accuracy: 62, responseTime: 6.5, improvement: -3 },
    ],
    averageScore: 55,
    averageAccuracy: 58.4,
    averageResponseTime: 6.8,
    totalSessions: 5,
    progressRate: 62,
    lastTrainingDate: '2024-03-14',
  },
  {
    patientId: 'P004',
    patientName: '홍○○',
    step: 2,
    sessions: [
      { date: '2024-02-22', score: 68, duration: 32, accuracy: 72, responseTime: 4.1, improvement: 4 },
      { date: '2024-03-01', score: 75, duration: 30, accuracy: 78, responseTime: 3.7, improvement: 7 },
      { date: '2024-03-08', score: 72, duration: 31, accuracy: 75, responseTime: 3.9, improvement: -3 },
      { date: '2024-03-15', score: 80, duration: 28, accuracy: 82, responseTime: 3.4, improvement: 8 },
      { date: '2024-03-22', score: 85, duration: 26, accuracy: 87, responseTime: 3.1, improvement: 5 },
    ],
    averageScore: 76,
    averageAccuracy: 78.8,
    averageResponseTime: 3.6,
    totalSessions: 5,
    progressRate: 85,
    lastTrainingDate: '2024-03-22',
  },
  {
    patientId: 'P005',
    patientName: '정○○',
    step: 2,
    sessions: [
      { date: '2024-02-23', score: 52, duration: 34, accuracy: 55, responseTime: 6.8, improvement: 3 },
      { date: '2024-03-02', score: 58, duration: 32, accuracy: 62, responseTime: 6.2, improvement: 7 },
      { date: '2024-03-09', score: 55, duration: 33, accuracy: 58, responseTime: 6.5, improvement: -4 },
      { date: '2024-03-16', score: 65, duration: 30, accuracy: 68, responseTime: 5.8, improvement: 10 },
      { date: '2024-03-23', score: 62, duration: 31, accuracy: 65, responseTime: 6.0, improvement: -3 },
    ],
    averageScore: 58.4,
    averageAccuracy: 61.6,
    averageResponseTime: 6.3,
    totalSessions: 5,
    progressRate: 65,
    lastTrainingDate: '2024-03-23',
  },
];

// 3단계 훈련 데이터
export const step3Data: StepTrainingData[] = [
  {
    patientId: 'P001',
    patientName: '김○○',
    step: 3,
    sessions: [
      { date: '2024-04-02', score: 85, duration: 35, accuracy: 88, responseTime: 2.5, improvement: 4 },
      { date: '2024-04-09', score: 90, duration: 32, accuracy: 92, responseTime: 2.1, improvement: 5 },
      { date: '2024-04-16', score: 88, duration: 33, accuracy: 90, responseTime: 2.3, improvement: -2 },
      { date: '2024-04-23', score: 95, duration: 30, accuracy: 96, responseTime: 1.9, improvement: 7 },
      { date: '2024-04-30', score: 92, duration: 31, accuracy: 94, responseTime: 2.0, improvement: -1 },
    ],
    averageScore: 90,
    averageAccuracy: 92,
    averageResponseTime: 2.2,
    totalSessions: 5,
    progressRate: 95,
    lastTrainingDate: '2024-04-30',
  },
  {
    patientId: 'P002',
    patientName: '박○○',
    step: 3,
    sessions: [
      { date: '2024-04-05', score: 68, duration: 38, accuracy: 72, responseTime: 4.8, improvement: 3 },
      { date: '2024-04-12', score: 75, duration: 35, accuracy: 78, responseTime: 4.2, improvement: 6 },
      { date: '2024-04-19', score: 72, duration: 37, accuracy: 75, responseTime: 4.5, improvement: -3 },
      { date: '2024-04-26', score: 82, duration: 33, accuracy: 85, responseTime: 3.8, improvement: 10 },
      { date: '2024-05-03', score: 78, duration: 34, accuracy: 82, responseTime: 4.0, improvement: -3 },
    ],
    averageScore: 75,
    averageAccuracy: 78.4,
    averageResponseTime: 4.3,
    totalSessions: 5,
    progressRate: 82,
    lastTrainingDate: '2024-05-03',
  },
  {
    patientId: 'P003',
    patientName: '최○○',
    step: 3,
    sessions: [
      { date: '2024-04-06', score: 62, duration: 40, accuracy: 65, responseTime: 6.2, improvement: 2 },
      { date: '2024-04-13', score: 68, duration: 38, accuracy: 72, responseTime: 5.8, improvement: 7 },
      { date: '2024-04-20', score: 65, duration: 39, accuracy: 68, responseTime: 6.0, improvement: -4 },
      { date: '2024-04-27', score: 75, duration: 36, accuracy: 78, responseTime: 5.3, improvement: 10 },
      { date: '2024-05-04', score: 72, duration: 37, accuracy: 75, responseTime: 5.5, improvement: -3 },
    ],
    averageScore: 68.4,
    averageAccuracy: 71.6,
    averageResponseTime: 5.8,
    totalSessions: 5,
    progressRate: 75,
    lastTrainingDate: '2024-05-04',
  },
  {
    patientId: 'P004',
    patientName: '홍○○',
    step: 3,
    sessions: [
      { date: '2024-04-04', score: 82, duration: 36, accuracy: 85, responseTime: 3.2, improvement: 4 },
      { date: '2024-04-11', score: 88, duration: 34, accuracy: 90, responseTime: 2.8, improvement: 6 },
      { date: '2024-04-18', score: 92, duration: 32, accuracy: 94, responseTime: 2.5, improvement: 4 },
      { date: '2024-04-25', score: 89, duration: 33, accuracy: 92, responseTime: 2.7, improvement: -3 },
      { date: '2024-05-02', score: 94, duration: 30, accuracy: 96, responseTime: 2.3, improvement: 5 },
    ],
    averageScore: 89,
    averageAccuracy: 91.4,
    averageResponseTime: 2.7,
    totalSessions: 5,
    progressRate: 94,
    lastTrainingDate: '2024-05-02',
  },
  {
    patientId: 'P005',
    patientName: '정○○',
    step: 3,
    sessions: [
      { date: '2024-04-03', score: 72, duration: 38, accuracy: 75, responseTime: 5.8, improvement: 3 },
      { date: '2024-04-10', score: 78, duration: 35, accuracy: 80, responseTime: 5.2, improvement: 6 },
      { date: '2024-04-17', score: 75, duration: 37, accuracy: 78, responseTime: 5.5, improvement: -3 },
      { date: '2024-04-24', score: 82, duration: 33, accuracy: 85, responseTime: 4.8, improvement: 7 },
      { date: '2024-05-01', score: 85, duration: 31, accuracy: 87, responseTime: 4.5, improvement: 3 },
    ],
    averageScore: 78.4,
    averageAccuracy: 81,
    averageResponseTime: 5.2,
    totalSessions: 5,
    progressRate: 85,
    lastTrainingDate: '2024-05-01',
  },
];

// 단계별 통계 데이터
export const stepStatistics = {
  step1: {
    totalPatients: step1Data.length,
    averageScore: 60.9,
    averageAccuracy: 64.6, // 1단계 평균 정확도
    averageResponseTime: 5.9, // 1단계 평균 반응 시간
    averageProgress: 68,
    completionRate: 70, // 1단계 완료율
  },
  step2: {
    totalPatients: step2Data.length,
    averageScore: 67.3,
    averageAccuracy: 70.3, // 2단계 평균 정확도
    averageResponseTime: 4.9, // 2단계 평균 반응 시간
    averageProgress: 75.2,
    completionRate: 78, // 2단계 완료율
  },
  step3: {
    totalPatients: step3Data.length,
    averageScore: 80.2,
    averageAccuracy: 82.9, // 3단계 평균 정확도
    averageResponseTime: 4.0, // 3단계 평균 반응 시간
    averageProgress: 86.2,
    completionRate: 88, // 3단계 완료율
  },
}; 