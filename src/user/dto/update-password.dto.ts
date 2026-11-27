import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class UpdatePasswordDto {
  @IsString({ message: 'ESSE DADO DEVERIA SER STRING' })
  @IsNotEmpty()
  currentPassword!: string;

  @IsString({ message: 'Nova Senha Precisa Ser Uma String' })
  @IsNotEmpty({ message: 'Nova Senha não deve ser vazio' })
  @MinLength(3, { message: 'Nova Senha deve ter no minimo 3 caracteres' })
  newPassword!: string;
}
