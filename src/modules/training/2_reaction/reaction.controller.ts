import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { ReactionService } from './reaction.service';
import { Create2ReactionDto } from './dto/create-2_reaction.dto';
import { Update2ReactionDto } from './dto/update-2_reaction.dto';

@Controller('training/reaction')
export class ReactionController {
  /*
    required functions;
    
    # scenario functions
    - create scenarios
    - get scenarios
    - delete scenarios
    - link voiceUrl to scenario
    - get voiceUrl from scenario

    # session functions
    - start session
    - end session
    - put session
  */
  constructor(private readonly reactionService: ReactionService) {}

  @Post()
  create(@Body() create2ReactionDto: Create2ReactionDto) {
    return this.reactionService.create(create2ReactionDto);
  }

  @Get()
  findAll() {
    return this.reactionService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.reactionService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() update2ReactionDto: Update2ReactionDto,
  ) {
    return this.reactionService.update(+id, update2ReactionDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.reactionService.remove(+id);
  }
}
