import { ForbiddenException, Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Loan } from './loan.entity';
import { Book } from '../books/book.entity';
import { CreateLoanDto } from './dto/create-loan.dto';
import { UpdateLoanDto } from './dto/update-loan.dto';

@Injectable()
export class LoansService {
  constructor(@InjectRepository(Loan) private loans: Repository<Loan>, private data: DataSource) {}
  findAll(userId: number) { return this.loans.find({ where: { user_id: userId }, relations: ['book'], order: { id: 'DESC' } }); }
  async create(userId: number, dto: CreateLoanDto) {
    return this.data.transaction(async manager => {
      const bookRepo = manager.getRepository(Book);
      const book = await bookRepo.findOne({ where: { id: dto.book_id }, lock: { mode: 'pessimistic_write' } });
      if (!book) throw new NotFoundException({ message: 'Buku tidak ditemukan' });
      if (book.stok < 1) throw new BadRequestException({ message: 'Stok buku habis' });
      book.stok -= 1; await bookRepo.save(book);
      const loan = manager.getRepository(Loan).create({ book_id: book.id, user_id: userId, tanggal_pinjam: dto.tanggal_pinjam || new Date().toISOString().slice(0,10), status: 'Dipinjam' });
      return manager.getRepository(Loan).save(loan);
    });
  }
  async update(userId: number, id: number, dto: UpdateLoanDto) {
    return this.data.transaction(async manager => {
      const repo = manager.getRepository(Loan);
      const loan = await repo.findOne({ where: { id } });
      if (!loan) throw new NotFoundException({ message: 'Peminjaman tidak ditemukan' });
      if (loan.user_id !== userId) throw new ForbiddenException({ message: 'Anda tidak memiliki izin untuk mengubah peminjaman ini' });
      if (loan.status === 'Dipinjam' && dto.status === 'Dikembalikan') {
        const book = await manager.getRepository(Book).findOne({ where: { id: loan.book_id } });
        if (book) { book.stok += 1; await manager.getRepository(Book).save(book); }
        loan.status = 'Dikembalikan'; loan.tanggal_kembali = dto.tanggal_kembali || new Date().toISOString().slice(0,10);
      }
      return repo.save(loan);
    });
  }
  async remove(userId: number, id: number) {
    return this.data.transaction(async manager => {
      const repo = manager.getRepository(Loan);
      const loan = await repo.findOne({ where: { id } });
      if (!loan) throw new NotFoundException({ message: 'Peminjaman tidak ditemukan' });
      if (loan.user_id !== userId) throw new ForbiddenException({ message: 'Anda tidak memiliki izin untuk menghapus peminjaman ini' });
      if (loan.status === 'Dipinjam') {
        const book = await manager.getRepository(Book).findOne({ where: { id: loan.book_id } });
        if (book) { book.stok += 1; await manager.getRepository(Book).save(book); }
      }
      await repo.remove(loan); return { message: 'Peminjaman berhasil dihapus' };
    });
  }
}
