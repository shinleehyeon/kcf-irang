import { Sentiment, SentimentType } from 'src/shared/enums/sentiments.enum';

export class CogQuizGenerateRespDto {
  status: string;
  code: number;
  message: string;
  imageUrl: string;
  label: SentimentType;
}
