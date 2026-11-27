import {
  BadRequestException,
  Body,
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from './entities/user.entities';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { HashingService } from '../common/hashing/hashing.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { UpdatePasswordDto } from './dto/update-password.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly hashingService: HashingService,
  ) {}

  async failIfEmailExists(email: string) {
    const exists = await this.userRepository.existsBy({
      email: email,
    });

    if (exists) {
      throw new ConflictException('Email ja existe');
    }
  }

  async findOneByOrFail(usuario: Partial<User>) {
    const user = await this.userRepository.findOneByOrFail(usuario);

    if (!user) {
      throw new NotFoundException('Usuario nao existe em nossa base de dados');
    }

    return user;
  }

  async createServie(usuario: CreateUserDto) {
    await this.failIfEmailExists(usuario.email);
    const hashedPassWord = await this.hashingService.hash(usuario.password);
    const newUser: CreateUserDto = {
      name: usuario.name,
      email: usuario.email,
      password: hashedPassWord,
    };

    const created = this.userRepository.create(newUser);
    await this.userRepository.save(created);
    // throw new Error('HEY JUDE NOT LAW');
    return created;
  }

  findByEmail(email: string) {
    return this.userRepository.findOneBy({ email });
  }

  findById(id: string) {
    return this.userRepository.findOneBy({ id });
  }

  save(usuario: User) {
    return this.userRepository.save(usuario);
  }

  async update(id: string, usuario: UpdateUserDto) {
    if (!usuario.name && !usuario.email) {
      throw new BadRequestException('Dados não enviados');
    }

    const isUser = await this.findOneByOrFail({ id });

    isUser.name = usuario.name ?? isUser.name;

    if (usuario.email && usuario.email !== isUser.email) {
      await this.failIfEmailExists(usuario.email);
      isUser.email = usuario.email;
      isUser.forceLogout = true;
    }

    return this.save(isUser);
  }

  async remove(id: string) {
    const user = await this.userRepository.findOneByOrFail({ id });
    await this.userRepository.remove(user);
    return user;
  }

  async updatePassWordService(id: string, usuario: UpdatePasswordDto) {
    const isUser = await this.findOneByOrFail({ id });

    const isValidPass = await this.hashingService.compare(
      usuario.currentPassword,
      isUser.password,
    );

    const newPassHashed = await this.hashingService.hash(usuario.newPassword);
    // const samePass = await this.hashingService.compare(
    //   isUser.password,
    //   newPassHashed,
    // );

    console.log('MAN AT WORK');
    // console.log(samePass);
    console.log(newPassHashed === isUser.password);
    // console.log(isUser.password);
    console.log('MAN AT WORK');

    if (newPassHashed === isUser.password && isValidPass) {
      throw new UnauthorizedException('A senha nao deve ser a mesma');
    }

    if (!isValidPass) {
      throw new UnauthorizedException('Senha atual invalida!');
    }

    isUser.password = await this.hashingService.hash(usuario.newPassword);
    isUser.forceLogout = true;

    return this.save(isUser);
  }
}
