import {
  Body,
  Controller,
  Get,
  Post,
  UseGuards,
  Req,
  Patch,
  Delete,
  BadRequestException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { CreateUserDto } from './dto/create-user.dto';
import { UserService } from './user.service';
// import { AuthGuard } from '@nestjs/passport';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
// import type { Request } from 'express';
import type { AuthenticatedRequest } from '../auth/types/authenticated-request';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserResponseDto } from './dto/user-response.dto';
import { UpdatePasswordDto } from './dto/update-password.dto';

@Controller('user')
export class UserController {
  constructor(
    private readonly configService: ConfigService,
    private readonly userService: UserService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Get('me')
  async findOneUser(@Req() req: AuthenticatedRequest) {
    const user = await this.userService.findOneByOrFail({ id: req.user.id });
    return new UserResponseDto(user);
  }

  @Get('test-error')
  testError() {
    console.log('CONTROLLER WAS CALLED');

    throw new BadRequestException('TEST ERROR');
  }

  @Post()
  async create(@Body() usuario: CreateUserDto) {
    // throw new Error('AAAARRIEGUAAAA__...');
    const criado = await this.userService.createServie(usuario);
    return new UserResponseDto(criado);
  }

  @UseGuards(JwtAuthGuard)
  @Patch('me')
  async update(
    @Body() usuario: UpdateUserDto,
    @Req() req: AuthenticatedRequest,
  ) {
    console.log('show-me-that');
    console.log(usuario);
    console.log('show-me-that');
    const updated = await this.userService.update(req.user.id, usuario);
    return new UserResponseDto(updated);
  }

  @UseGuards(JwtAuthGuard)
  @Patch('me/password')
  async updatePassWord(
    @Body() usuario: UpdatePasswordDto,
    @Req() req: AuthenticatedRequest,
  ) {
    console.log('show-me-that');
    console.log(usuario);
    console.log('show-me-that');
    const updated = await this.userService.updatePassWordService(
      req.user.id,
      usuario,
    );
    return new UserResponseDto(updated);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('me')
  async remove(@Req() req: AuthenticatedRequest) {
    const user = await this.userService.remove(req.user.id);
    return new UserResponseDto(user);
  }

  @Get('respondido')
  respondido() {
    return `
    ** estas questões, devidamente ponderadas, 
    levantam dúvidas sobre se o desenvolvimento 
    contínuo de distintas formas de atuação auxilia **
    `;
  }
}
