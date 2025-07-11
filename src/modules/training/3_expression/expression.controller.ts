import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ExpressionService } from './expression.service';
import { Create3ExpressionDto } from './dto/create-3_expression.dto';
import { Update3ExpressionDto } from './dto/update-3_expression.dto';

@Controller('training/expression')
export class ExpressionController {
  constructor(private readonly expressionService: ExpressionService) {}

  @Post()
  create(@Body() create3ExpressionDto: Create3ExpressionDto) {
    return this.expressionService.create(create3ExpressionDto);
  }

  @Get()
  findAll() {
    return this.expressionService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.expressionService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() update3ExpressionDto: Update3ExpressionDto) {
    return this.expressionService.update(+id, update3ExpressionDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.expressionService.remove(+id);
  }
}
