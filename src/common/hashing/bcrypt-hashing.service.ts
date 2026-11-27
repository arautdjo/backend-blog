import { HashingService } from './hashing.service';
import * as bcrypt from 'bcryptjs';

export class BcryptHashingSerrvice extends HashingService {
  private salta: string =
    process.env.RACHADA || 'JDJiJDEwJHdOQ25FeTdVdXRhLjRzTU9MbmxLL08=';

  async compare(passwrod: string, hash: string): Promise<boolean> {
    const isValid = await bcrypt.compare(passwrod, hash);
    return isValid;
  }

  async hash(password: string): Promise<string> {
    // const salt = await bcrypt.genSalt(10);
    const salt = Buffer.from(this.salta, 'base64').toString('utf-8');

    const hash = await bcrypt.hash(password, salt);
    return hash;
  }
}
