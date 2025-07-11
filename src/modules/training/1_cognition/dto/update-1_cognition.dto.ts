import { PartialType } from '@nestjs/swagger';
import { Create1CognitionDto } from './create-1_cognition.dto';

export class Update1CognitionDto extends PartialType(Create1CognitionDto) {}
