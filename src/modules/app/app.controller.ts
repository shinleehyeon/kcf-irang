import { Controller, Get } from '@nestjs/common';

@Controller('app')
export class AppController {
  constructor() {}

  @Get()
  async getRoot() {
    return { message: 'Skills Stresser API developed by Sigmoid Labs.' };
  }

  @Get('/health')
  async getHealth() {
    return { status: 'ok' };
  }
}
