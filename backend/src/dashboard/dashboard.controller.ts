import { Controller, Get } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
@Controller()
export class DashboardController {
  constructor(private service: DashboardService) {}
  @Get('alerts') alerts() { return this.service.alerts(); }
  @Get('forecast') forecast() { return this.service.forecast(); }
  @Get('reports/summary') summary() { return this.service.summary(); }
}
