import { Injectable } from '@nestjs/common';

@Injectable()
export class DetailService {
  getHello(): string {
    return 'Hello detail!';
  }
}
