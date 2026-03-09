import { Injectable } from '@nestjs/common';
import { HashingService } from './hashing.service';
import { genSalt, hash, compare } from 'bcrypt';

@Injectable()
export class BcryptService implements HashingService {
  async compare(data: string | Buffer, encrypted: string) {
    return compare(data, encrypted);
  }

  async hash(data: string | Buffer) {
    const salt = await genSalt();
    return hash(data, salt);
  }
}
