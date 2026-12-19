import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello() {
    return {
      message: 'CentumTrace API Server is running'
    }
  }
}
