import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SolapiMessageService } from 'solapi';

@Injectable()
export class SmsService {
  private readonly messageService: any;
  private readonly logger = new Logger(SmsService.name);

  constructor(private readonly configService: ConfigService) {
    const apiKey = this.configService.get<string>('SOLAPI_API_KEY');
    const apiSecret = this.configService.get<string>('SOLAPI_API_SECRET');
    this.messageService = new SolapiMessageService(apiKey, apiSecret);
  }

  async sendSMS(to: string, text: string) {
    to = to.replace(/[^0-9]/g, '');
    const senderNumber = this.configService.get<string>('SOLAPI_SENDER_NUMBER');

    const message = {
      text: text,
      to,
      from: senderNumber,
    };

    try {
      const result = await this.messageService.send(message);
      this.logger.log(`SMS sent successfully to ${to}`);
      return result;
    } catch (e) {
      throw new Error(e.message);
    }
  }
}
