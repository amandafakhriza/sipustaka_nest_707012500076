import { Type } from 'class-transformer';
import { IsInt, IsNotEmpty, IsString, Max, Min } from 'class-validator';

export class CreateBookDto {
  @IsString() @IsNotEmpty() judul: string;
  @IsString() @IsNotEmpty() penulis: string;
  @IsString() @IsNotEmpty() penerbit: string;

  @Type(() => Number) @IsInt() @Min(1000) @Max(3000)
  tahun_terbit: number;

  @Type(() => Number) @IsInt() @Min(0)
  stok: number;
}