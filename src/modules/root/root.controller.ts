import { Controller, Get } from '@nestjs/common';

@Controller('root')
export class RootController {
  constructor() {}

  @Get('/')
  getRoot() {
    return 'Hello World';
  }

  @Get('/health')
  healthCheck() {
    return 'OK';
  }
}
