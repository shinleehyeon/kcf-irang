// 훈련 세션 상세 데이터 타입 정의
export interface TrainingSession {
  sessionId: string;
  patientId: string;
  patientName: string;
  date: string;
  startTime: string;
  endTime: string;
  duration: number; // 분 단위
  step: 1 | 2 | 3;
  totalQuestions: number;
  correctAnswers: number;
  accuracy: number; // 정확도 %
  averageResponseTime: number; // 평균 반응 시간 (초)
  sessionScore: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  notes: string;
  questionDetails: QuestionDetail[];
}

export interface QuestionDetail {
  questionId: string;
  questionType: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  question: string;
  correctAnswer: string;
  userAnswer: string;
  isCorrect: boolean;
  responseTime: number; // 초
  attempts: number;
}

// 샘플 훈련 세션 데이터
export const trainingSessionsData: TrainingSession[] = [
  {
    sessionId: 'S001',
    patientId: 'P001',
    patientName: '김○○',
    date: '2024-12-15',
    startTime: '14:00',
    endTime: '14:30',
    duration: 30,
    step: 2,
    totalQuestions: 20,
    correctAnswers: 18,
    accuracy: 90,
    averageResponseTime: 2.5,
    sessionScore: 92,
    difficulty: 'Medium',
    notes: '집중력이 향상되었으며, 복잡한 문제도 차분히 해결함',
    questionDetails: [
      {
        questionId: 'Q001',
        questionType: '단어 인식',
        difficulty: 'Easy',
        question: '다음 그림이 나타내는 단어를 선택하세요: [사과 그림]',
        correctAnswer: '사과',
        userAnswer: '사과',
        isCorrect: true,
        responseTime: 1.8,
        attempts: 1,
      },
      {
        questionId: 'Q002',
        questionType: '문장 완성',
        difficulty: 'Medium',
        question: '□에 알맞은 단어: 나는 □에서 책을 읽습니다.',
        correctAnswer: '도서관',
        userAnswer: '도서관',
        isCorrect: true,
        responseTime: 3.2,
        attempts: 1,
      },
      {
        questionId: 'Q003',
        questionType: '순서 배열',
        difficulty: 'Hard',
        question: '다음 문장을 올바른 순서로 배열하세요: [학교에 / 갑니다 / 나는]',
        correctAnswer: '나는 학교에 갑니다',
        userAnswer: '나는 갑니다 학교에',
        isCorrect: false,
        responseTime: 5.1,
        attempts: 2,
      },
    ],
  },
  {
    sessionId: 'S002',
    patientId: 'P002',
    patientName: '박○○',
    date: '2024-12-15',
    startTime: '15:00',
    endTime: '15:25',
    duration: 25,
    step: 1,
    totalQuestions: 15,
    correctAnswers: 11,
    accuracy: 73,
    averageResponseTime: 4.2,
    sessionScore: 75,
    difficulty: 'Easy',
    notes: '기초 단계에서 꾸준한 개선을 보임, 반응 시간이 단축됨',
    questionDetails: [
      {
        questionId: 'Q004',
        questionType: '그림 매칭',
        difficulty: 'Easy',
        question: '같은 그림을 찾으세요: [고양이 그림]',
        correctAnswer: '고양이',
        userAnswer: '고양이',
        isCorrect: true,
        responseTime: 3.5,
        attempts: 1,
      },
      {
        questionId: 'Q005',
        questionType: '색깔 인식',
        difficulty: 'Easy',
        question: '이 물건의 색깔은?: [빨간 사과]',
        correctAnswer: '빨간색',
        userAnswer: '빨간색',
        isCorrect: true,
        responseTime: 2.8,
        attempts: 1,
      },
    ],
  },
  {
    sessionId: 'S003',
    patientId: 'P003',
    patientName: '최○○',
    date: '2024-12-14',
    startTime: '10:30',
    endTime: '11:00',
    duration: 30,
    step: 1,
    totalQuestions: 18,
    correctAnswers: 8,
    accuracy: 44,
    averageResponseTime: 6.8,
    sessionScore: 48,
    difficulty: 'Easy',
    notes: '어려움을 겪고 있으나 포기하지 않고 끝까지 시도함',
    questionDetails: [
      {
        questionId: 'Q006',
        questionType: '기본 어휘',
        difficulty: 'Easy',
        question: '이것은 무엇입니까?: [책 그림]',
        correctAnswer: '책',
        userAnswer: '종이',
        isCorrect: false,
        responseTime: 8.2,
        attempts: 3,
      },
    ],
  },
  {
    sessionId: 'S004',
    patientId: 'P004',
    patientName: '홍○○',
    date: '2024-12-14',
    startTime: '16:00',
    endTime: '16:35',
    duration: 35,
    step: 3,
    totalQuestions: 25,
    correctAnswers: 23,
    accuracy: 92,
    averageResponseTime: 2.1,
    sessionScore: 95,
    difficulty: 'Hard',
    notes: '고급 단계에서 탁월한 성과, 복합적 사고 능력 향상',
    questionDetails: [
      {
        questionId: 'Q007',
        questionType: '추론 문제',
        difficulty: 'Hard',
        question: '다음 상황에서 가장 적절한 행동은?: 비가 오는데 우산이 없을 때',
        correctAnswer: '실내에서 기다리거나 우산을 빌린다',
        userAnswer: '실내에서 기다린다',
        isCorrect: true,
        responseTime: 1.9,
        attempts: 1,
      },
    ],
  },
  {
    sessionId: 'S005',
    patientId: 'P005',
    patientName: '정○○',
    date: '2024-12-13',
    startTime: '11:00',
    endTime: '11:30',
    duration: 30,
    step: 2,
    totalQuestions: 20,
    correctAnswers: 15,
    accuracy: 75,
    averageResponseTime: 3.8,
    sessionScore: 78,
    difficulty: 'Medium',
    notes: '중급 단계에서 안정적 성과, 지속적인 발전 필요',
    questionDetails: [
      {
        questionId: 'Q008',
        questionType: '상황 이해',
        difficulty: 'Medium',
        question: '친구가 슬퍼할 때 어떻게 해야 할까요?',
        correctAnswer: '위로해준다',
        userAnswer: '위로해준다',
        isCorrect: true,
        responseTime: 3.2,
        attempts: 1,
      },
    ],
  },
];

// 통계 데이터
export const sessionStatistics = {
  totalSessions: trainingSessionsData.length,
  averageAccuracy: 74.8,
  averageResponseTime: 3.9,
  averageScore: 77.6,
  stepDistribution: {
    step1: 2,
    step2: 2,
    step3: 1,
  },
  difficultyDistribution: {
    Easy: 2,
    Medium: 2,
    Hard: 1,
  },
}; 