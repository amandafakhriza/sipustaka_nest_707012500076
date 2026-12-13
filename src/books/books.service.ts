import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Book } from './book.entity';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { unlink } from 'fs/promises';
import { join } from 'path';

@Injectable()
export class BooksService {
  constructor(@InjectRepository(Book) private repo: Repository<Book>) {}
  findAll() { return this.repo.find({ order: { id: 'DESC' } }); }
  async findOne(id: number) { const book = await this.repo.findOne({ where: { id } }); if (!book) throw new NotFoundException({ message: 'Buku tidak ditemukan' }); return book; }
  async create(dto: CreateBookDto, file?: Express.Multer.File) { return this.repo.save(this.repo.create({ ...dto, cover: file?.filename || null })); }
  async update(id: number, dto: UpdateBookDto, file?: Express.Multer.File) {
    const book = await this.findOne(id);
    if (file && book.cover) await this.removeFile(book.cover);
    Object.assign(book, dto);
    if (file) book.cover = file.filename;
    return this.repo.save(book);
  }
  async remove(id: number) { const book = await this.findOne(id); if (book.cover) await this.removeFile(book.cover); await this.repo.remove(book); return { message: 'Buku berhasil dihapus' }; }
  private async removeFile(name: string) { try { await unlink(join(process.cwd(), 'uploads', 'covers', name)); } catch {} }
}
