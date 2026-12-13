import { IsIn, IsOptional, IsDateString } from 'class-validator';
export class UpdateLoanDto {
  @IsOptional() @IsIn(['Dikembalikan']) status?: string;
  @IsOptional() @IsDateString() tanggal_kembali?: string;
}
