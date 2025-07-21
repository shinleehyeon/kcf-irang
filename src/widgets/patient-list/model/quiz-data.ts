export interface QuizQuestion {
  questionId: string;
  step: 1 | 2 | 3;
  type: string;
  question: string;
  imageUrl?: string;
  choices: QuizChoice[];
  correctAnswer: string;
  userAnswer?: string;
  isCorrect?: boolean;
  responseTime?: number;
}

export interface QuizChoice {
  id: string;
  text: string;
  imageUrl?: string;
  isCorrect: boolean;
}
export const patientQuizData: Record<string, Record<number, QuizQuestion[]>> = {
  // 김○○ 퀴즈 데이터
  P001: {
    1: [
      {
        questionId: 'P001-1-Q1',
        step: 1,
        type: '기본 표정 인식',
        question: '이 사람의 표정을 보고 기분을 맞춰보세요.',
        imageUrl: '/image/emotion/face.jpg',
        choices: [
          {
            id: 'c1',
            text: '기쁨',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: true,
          },
          {
            id: 'c2',
            text: '슬픔',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: false,
          },
          {
            id: 'c3',
            text: '화남',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: false,
          },
          {
            id: 'c4',
            text: '놀람',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: false,
          },
        ],
        correctAnswer: '기쁨',
        userAnswer: '기쁨',
        isCorrect: true,
        responseTime: 2.3,
      },
      {
        questionId: 'P001-1-Q2',
        step: 1,
        type: '기본 표정 인식',
        question: '아기가 어떤 기분인지 선택해보세요.',
        imageUrl: '/image/emotion/face.jpg',
        choices: [
          {
            id: 'c1',
            text: '기쁨',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: false,
          },
          {
            id: 'c2',
            text: '슬픔',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: true,
          },
          {
            id: 'c3',
            text: '화남',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: false,
          },
          {
            id: 'c4',
            text: '놀람',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: false,
          },
        ],
        correctAnswer: '슬픔',
        userAnswer: '슬픔',
        isCorrect: true,
        responseTime: 1.8,
      },
    ],
    2: [
      {
        questionId: 'P001-2-Q1',
        step: 2,
        type: '상황 이해',
        question: '엄마가 웃고 있는 표정을 보고 어떤 기분인지 맞춰보세요.',
        imageUrl: '/image/emotion/face.jpg',
        choices: [
          {
            id: 'c1',
            text: '기쁨',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: true,
          },
          {
            id: 'c2',
            text: '슬픔',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: false,
          },
          {
            id: 'c3',
            text: '화남',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: false,
          },
          {
            id: 'c4',
            text: '놀람',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: false,
          },
        ],
        correctAnswer: '기쁨',
        userAnswer: '기쁨',
        isCorrect: true,
        responseTime: 3.1,
      },
    ],
    3: [
      {
        questionId: 'P001-3-Q1',
        step: 3,
        type: '복합 감정 추론',
        question: '친구가 선물을 받았지만 원하던 것이 아닐 때의 복잡한 감정은?',
        imageUrl: '/image/emotion/face.jpg',
        choices: [
          {
            id: 'c1',
            text: '매우 기쁨',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: false,
          },
          {
            id: 'c2',
            text: '매우 화남',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: false,
          },
          {
            id: 'c3',
            text: '기쁘면서도 실망스러운',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: true,
          },
          {
            id: 'c4',
            text: '무감정',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: false,
          },
        ],
        correctAnswer: '기쁘면서도 실망스러운',
        userAnswer: '기쁘면서도 실망스러운',
        isCorrect: true,
        responseTime: 4.2,
      },
    ],
  },
  // 박○○ 퀴즈 데이터
  P002: {
    1: [
      {
        questionId: 'P002-1-Q1',
        step: 1,
        type: '기본 표정 인식',
        question: '할머니의 표정을 보고 기분을 맞춰보세요.',
        imageUrl: '/image/emotion/face.jpg',
        choices: [
          {
            id: 'c1',
            text: '기쁨',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: true,
          },
          {
            id: 'c2',
            text: '슬픔',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: false,
          },
          {
            id: 'c3',
            text: '화남',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: false,
          },
          {
            id: 'c4',
            text: '놀람',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: false,
          },
        ],
        correctAnswer: '기쁨',
        userAnswer: '슬픔',
        isCorrect: false,
        responseTime: 4.8,
      },
      {
        questionId: 'P002-1-Q2',
        step: 1,
        type: '기본 표정 인식',
        question: '강아지가 어떤 기분인지 선택해보세요.',
        imageUrl: '/image/emotion/face.jpg',
        choices: [
          {
            id: 'c1',
            text: '기쁨',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: true,
          },
          {
            id: 'c2',
            text: '슬픔',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: false,
          },
          {
            id: 'c3',
            text: '화남',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: false,
          },
          {
            id: 'c4',
            text: '놀람',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: false,
          },
        ],
        correctAnswer: '기쁨',
        userAnswer: '기쁨',
        isCorrect: true,
        responseTime: 3.2,
      },
    ],
  },
  // 최○○ 퀴즈 데이터
  P003: {
    1: [
      {
        questionId: 'P003-1-Q1',
        step: 1,
        type: '기본 표정 인식',
        question: '이 사람이 어떤 기분인지 맞춰보세요.',
        imageUrl: '/image/emotion/face.jpg',
        choices: [
          {
            id: 'c1',
            text: '기쁨',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: true,
          },
          {
            id: 'c2',
            text: '슬픔',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: false,
          },
          {
            id: 'c3',
            text: '화남',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: false,
          },
          {
            id: 'c4',
            text: '놀람',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: false,
          },
        ],
        correctAnswer: '기쁨',
        userAnswer: '슬픔',
        isCorrect: false,
        responseTime: 6.5,
      },
    ],
  },
  // 홍○○ 퀴즈 데이터
  P004: {
    3: [
      {
        questionId: 'P004-3-Q1',
        step: 3,
        type: '고급 감정 추론',
        question: '이 상황에서 가장 적절한 감정 반응은?',
        imageUrl: '/image/emotion/face.jpg',
        choices: [
          {
            id: 'c1',
            text: '고민스러운',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: true,
          },
          {
            id: 'c2',
            text: '무관심한',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: false,
          },
          {
            id: 'c3',
            text: '화가 난',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: false,
          },
          {
            id: 'c4',
            text: '슬픈',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: false,
          },
        ],
        correctAnswer: '고민스러운',
        userAnswer: '고민스러운',
        isCorrect: true,
        responseTime: 2.1,
      },
    ],
  },
  // 정○○ 퀴즈 데이터
  P005: {
    2: [
      {
        questionId: 'P005-2-Q1',
        step: 2,
        type: '상황별 감정 이해',
        question: '친구가 시험에서 좋은 점수를 받았을 때의 감정을 선택하세요.',
        imageUrl: '/image/emotion/face.jpg',
        choices: [
          {
            id: 'c1',
            text: '자랑스러움',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: true,
          },
          {
            id: 'c2',
            text: '부끄러움',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: false,
          },
          {
            id: 'c3',
            text: '걱정됨',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: false,
          },
          {
            id: 'c4',
            text: '지루함',
            imageUrl: '/image/emotion/face.jpg',
            isCorrect: false,
          },
        ],
        correctAnswer: '자랑스러움',
        userAnswer: '자랑스러움',
        isCorrect: true,
        responseTime: 2.8,
      },
    ],
  },
};
