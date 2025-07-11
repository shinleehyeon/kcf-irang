import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CognitionService } from './cognition.service';
import { Create1CognitionDto } from './dto/create-1_cognition.dto';
import { Update1CognitionDto } from './dto/update-1_cognition.dto';

@Controller('training/cognition')
export class CognitionController {
  constructor(private readonly cognitionService: CognitionService) {}

  @Post()
  create(@Body() create1CognitionDto: Create1CognitionDto) {
    return this.cognitionService.create(create1CognitionDto);
  }

  @Get()
  findAll() {
    return this.cognitionService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.cognitionService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() update1CognitionDto: Update1CognitionDto) {
    return this.cognitionService.update(+id, update1CognitionDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.cognitionService.remove(+id);
  }
}
