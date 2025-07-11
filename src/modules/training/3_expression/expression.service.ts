import { Injectable } from '@nestjs/common';
import { Create3ExpressionDto } from './dto/create-3_expression.dto';
import { Update3ExpressionDto } from './dto/update-3_expression.dto';

@Injectable()
export class ExpressionService {
  create(create3ExpressionDto: Create3ExpressionDto) {
    return 'This action adds a new 3Expression';
  }

  findAll() {
    return `This action returns all 3Expression`;
  }

  findOne(id: number) {
    return `This action returns a #${id} 3Expression`;
  }

  update(id: number, update3ExpressionDto: Update3ExpressionDto) {
    return `This action updates a #${id} 3Expression`;
  }

  remove(id: number) {
    return `This action removes a #${id} 3Expression`;
  }
}
