export enum Sentiment {
  ANGER = 'anger', // 화남
  CONTEMPT = 'contempt', // 경멸
  DISGUST = 'disgust', // 역겨움
  FEAR = 'fear', // 두려움
  HAPPY = 'happy', // 기쁨
  SAD = 'sad', // 슬픔
  SURPRISED = 'surprised', // 놀람
  // NEUTRAL = 'neutral', // 중립
}

export enum SentimentName {
  ANGER = '화남',
  CONTEMPT = '경멸',
  DISGUST = '역겨움',
  FEAR = '두려움',
  HAPPY = '기쁨',
  SAD = '슬픔',
  SURPRISED = '놀람',
  NEUTRAL = '중립',
}

export type SentimentType = Sentiment;
