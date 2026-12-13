import { Controller, Get, Post, Put, Patch, Delete, Param, Body, UseGuards, UseInterceptors, UploadedFile, ParseIntPipe, Res, NotFoundException } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { existsSync, mkdirSync } from 'fs';
import { Response } from 'express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

const uploadDir = join(process.cwd(), 'uploads', 'covers');
if (!existsSync(uploadDir)) mkdirSync(uploadDir, { recursive: true });
const coverUpload = FileInterceptor('cover', {
  storage: diskStorage({ destination: uploadDir, filename: (_req, file, cb) => cb(null, `${Date.now()}-${Math.round(Math.random()*1e9)}${extname(file.originalname).toLowerCase()}`) }),
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => cb(null, /^image\/(jpeg|png)$/.test(file.mimetype)),
});

@Controller('books')
export class BooksController {
  constructor(private service: BooksService) {}
  @Get() findAll() { return this.service.findAll(); }
  @Get(':id/cover') async cover(@Param('id', ParseIntPipe) id: number, @Res() res: Response) {
    const book = await this.service.findOne(id);
    if (!book.cover) throw new NotFoundException({ message: 'Sampul tidak ditemukan' });
    return res.sendFile(join(uploadDir, book.cover));
  }
  @Get(':id') findOne(@Param('id', ParseIntPipe) id: number) { return this.service.findOne(id); }
  @UseGuards(JwtAuthGuard) @UseInterceptors(coverUpload)
  @Post() create(@Body() dto: CreateBookDto, @UploadedFile() file: Express.Multer.File) { return this.service.create(dto, file); }
  @UseGuards(JwtAuthGuard) @UseInterceptors(coverUpload)
  @Put(':id') update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateBookDto, @UploadedFile() file: Express.Multer.File) { return this.service.update(id, dto, file); }
  @UseGuards(JwtAuthGuard) @UseInterceptors(coverUpload)
  @Patch(':id') patch(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateBookDto, @UploadedFile() file: Express.Multer.File) { return this.service.update(id, dto, file); }
  @UseGuards(JwtAuthGuard) @Delete(':id') remove(@Param('id', ParseIntPipe) id: number) { return this.service.remove(id); }
}
