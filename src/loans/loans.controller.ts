import { Controller, Get, Post, Patch, Delete, Param, Body, Req, UseGuards, ParseIntPipe } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { LoansService } from './loans.service';
import { CreateLoanDto } from './dto/create-loan.dto';
import { UpdateLoanDto } from './dto/update-loan.dto';

@UseGuards(JwtAuthGuard)
@Controller('loans')
export class LoansController {
  constructor(private service: LoansService) {}
  @Get() findAll(@Req() req: any) { return this.service.findAll(Number(req.user.sub)); }
  @Post() create(@Req() req: any, @Body() dto: CreateLoanDto) { return this.service.create(Number(req.user.sub), dto); }
  @Patch(':id') update(@Req() req: any, @Param('id', ParseIntPipe) id: number, @Body() dto: UpdateLoanDto) { return this.service.update(Number(req.user.sub), id, dto); }
  @Delete(':id') remove(@Req() req: any, @Param('id', ParseIntPipe) id: number) { return this.service.remove(Number(req.user.sub), id); }
}
