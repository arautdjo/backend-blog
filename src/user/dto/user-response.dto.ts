import { User } from '../entities/user.entities';

export class UserResponseDto {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly createdAt: Date;
  readonly updatedAt: Date;

  constructor(usuario: User) {
    this.id = usuario.id;
    this.email = usuario.email;
    this.name = usuario.name;
    this.createdAt = usuario.createdAt;
    this.updatedAt = usuario.updatedAt;
  }
}
