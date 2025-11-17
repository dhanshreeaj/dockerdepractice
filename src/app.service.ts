import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    console.log('Server running on port', process.env.PORT);
    return 'Hello World!';
  }
}
