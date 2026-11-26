import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { SuppliersService } from './suppliers.service';
@Controller('suppliers')
export class SuppliersController {
 constructor(private service: SuppliersService) {}
 @Get() findAll() { return this.service.findAll(); }
 @Get(':id') findOne(@Param('id', ParseIntPipe) id: number) { return this.service.findOne(id); }
 @Post() create(@Body() body: any) { return this.service.create(body); }
 @Put(':id') update(@Param('id', ParseIntPipe) id: number, @Body() body: any) { return this.service.update(id, body); }
 @Delete(':id') remove(@Param('id', ParseIntPipe) id: number) { return this.service.remove(id); }
}
