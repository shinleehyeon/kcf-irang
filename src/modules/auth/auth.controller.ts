import { Body, Controller, Get, Post, Res } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignInDto } from './dto/sign-in.dto';
import { ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Response } from 'express';

@Controller('auth')
export class AuthController {
  /**
   * 구현 필요
   * sign in
   * logout
   */
  constructor(private readonly authService: AuthService) {}

  @Post('/login')
  @ApiOperation({ summary: 'Child App Sign in' })
  @ApiBody({ type: SignInDto })
  @ApiResponse({ status: 201, description: 'Sign in successfully' })
  async signIn(
    @Body() signInDto: SignInDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { id, role } = await this.authService.signIn(signInDto);

    res.cookie('id', id, {
      httpOnly: true,
      secure: true,
      maxAge: 1000 * 60 * 60 * 24 * 30,
    });

    res.cookie('role', role, {
      httpOnly: true,
      secure: true,
      maxAge: 1000 * 60 * 60 * 24 * 30,
    });

    return { id, role };
  }

  @Get('/logout')
  @ApiOperation({ summary: 'Logout' })
  @ApiResponse({
    status: 200,
    schema: {
      type: 'object',
      properties: { message: { type: 'string' } },
    },
  })
  logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie('id');
    res.clearCookie('role');
    return { message: 'Logout successfully' };
  }
}
