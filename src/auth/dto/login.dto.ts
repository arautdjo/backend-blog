import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
  @IsEmail({}, { message: 'Ta bom nao esse E-MAIL' })
  email: string = '';
  @IsString({ message: 'ESSE DADO DEVERIA SER STRING' })
  @IsNotEmpty()
  password: string = '';
}
