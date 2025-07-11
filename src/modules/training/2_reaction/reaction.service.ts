import { Injectable } from '@nestjs/common';
import { Create2ReactionDto } from './dto/create-2_reaction.dto';
import { Update2ReactionDto } from './dto/update-2_reaction.dto';

@Injectable()
export class ReactionService {
  create(create2ReactionDto: Create2ReactionDto) {
    return 'This action adds a new 2Reaction';
  }

  findAll() {
    return `This action returns all 2Reaction`;
  }

  findOne(id: number) {
    return `This action returns a #${id} 2Reaction`;
  }

  update(id: number, update2ReactionDto: Update2ReactionDto) {
    return `This action updates a #${id} 2Reaction`;
  }

  remove(id: number) {
    return `This action removes a #${id} 2Reaction`;
  }
}
