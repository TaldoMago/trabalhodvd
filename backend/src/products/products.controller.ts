import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Put, Query } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
@Controller('products')
export class ProductsController {
 constructor(private service: ProductsService) {}
 @Get() findAll(@Query('q') q = '', @Query('category') category?: string) { return this.service.findAll(q, category); }
 @Get(':id') findOne(@Param('id', ParseIntPipe) id: number) { return this.service.findOne(id); }
 @Post() create(@Body() dto: CreateProductDto) { return this.service.create(dto); }
 @Put(':id') update(@Param('id', ParseIntPipe) id: number, @Body() dto: Partial<CreateProductDto>) { return this.service.update(id, dto); }
 @Patch(':id') patch(@Param('id', ParseIntPipe) id: number, @Body() dto: Partial<CreateProductDto>) { return this.service.update(id, dto); }
 @Delete(':id') remove(@Param('id', ParseIntPipe) id: number) { return this.service.remove(id); }
}
