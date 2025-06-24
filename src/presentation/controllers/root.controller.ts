import { Controller, Get } from '@nestjs/common';

@Controller('root')
export class RootController {
  constructor() {}

  @Get()
  async getRoot() {
    return { message: 'Irang BE API' };
  }

  @Get('/health')
  async getHealth() {
    return { status: 'ok' };
  }
}
