import { Injectable } from '@nestjs/common';
import { Create1CognitionDto } from './dto/create-1_cognition.dto';
import { Update1CognitionDto } from './dto/update-1_cognition.dto';

@Injectable()
export class CognitionService {
  create(create1CognitionDto: Create1CognitionDto) {
    return 'This action adds a new 1Cognition';
  }

  findAll() {
    return `This action returns all 1Cognition`;
  }

  findOne(id: number) {
    return `This action returns a #${id} 1Cognition`;
  }

  update(id: number, update1CognitionDto: Update1CognitionDto) {
    return `This action updates a #${id} 1Cognition`;
  }

  remove(id: number) {
    return `This action removes a #${id} 1Cognition`;
  }
}
