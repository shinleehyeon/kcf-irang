import { PartialType } from '@nestjs/swagger';
import { Create3ExpressionDto } from './create-3_expression.dto';

export class Update3ExpressionDto extends PartialType(Create3ExpressionDto) {}
