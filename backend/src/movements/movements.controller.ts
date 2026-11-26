import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { MovementsService } from './movements.service';
@Controller('movements')
export class MovementsController {
 constructor(private service: MovementsService) {}
 @Get() findAll(@Query('productId') productId?: string, @Query('limit') limit?: string) { return this.service.findAll(productId ? Number(productId) : undefined, limit ? Number(limit) : undefined); }
 @Post() create(@Body() body: any) { return this.service.create(body, { name: 'Sistema' }); }
}
