import { Request } from 'express';
import { User } from '../../user/entities/user.entities';

export interface AuthenticatedRequest extends Request {
  user: User;
}
