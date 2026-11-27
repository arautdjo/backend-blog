import { IsNotEmpty, IsEmail, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsString({ message: 'Nome Precisa Ser Uma String' })
  @IsNotEmpty({ message: 'Nome não debve ser vazio' })
  name: string = '';
  @IsEmail({}, { message: 'Email Invalido' })
  email: string = '';
  @IsString({ message: 'Password Precisa Ser Uma String' })
  @IsNotEmpty({ message: 'Password não debve ser vazio' })
  @MinLength(3, { message: 'A senha deve ter no minimo 3 caracteres' })
  password: string = '';
}
