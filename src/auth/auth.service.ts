import { Injectable, UnauthorizedException } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { UserService } from '../user/user.service';
import { HashingService } from '../common/hashing/hashing.service';
import { JwtService } from '@nestjs/jwt';
import { jwtPayload } from './types/jwt-payload.type';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly hasService: HashingService,
    private readonly jwtService: JwtService,
  ) {}

  async loginho(loginDto: LoginDto) {
    const loggedIn = await this.userService.findByEmail(loginDto.email);

    const Error = new UnauthorizedException('Usuario ou Senha Invalidos...');

    if (!loggedIn) {
      throw Error;
    }

    const isPassValid = await this.hasService.compare(
      loginDto.password,
      loggedIn.password,
    );

    if (!isPassValid) {
      throw Error;
    }

    const jwtPayLoad: jwtPayload = {
      sub: loggedIn.id,
      email: loggedIn.email,
    };

    const accessToken = await this.jwtService.signAsync(jwtPayLoad);
    loggedIn.forceLogout = false;
    await this.userService.save(loggedIn);

    return { accessToken };
  }
}
