import { PartialType } from '@nestjs/swagger';
import { Create2ReactionDto } from './create-2_reaction.dto';

export class Update2ReactionDto extends PartialType(Create2ReactionDto) {}
