export abstract class HashingService {
  abstract hash(password: string): Promise<string>;
  abstract compare(passwrod: string, hash: string): Promise<boolean>;
}
