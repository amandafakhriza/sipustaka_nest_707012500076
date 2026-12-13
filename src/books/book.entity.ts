import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { Loan } from '../loans/loan.entity';

@Entity('books')
export class Book {
  @PrimaryGeneratedColumn() id: number;
  @Column({ length: 255 }) judul: string;
  @Column({ length: 255 }) penulis: string;
  @Column({ length: 255 }) penerbit: string;
  @Column({ type: 'int' }) tahun_terbit: number;
  @Column({ type: 'int', default: 0 }) stok: number;
  @Column({ length: 255, nullable: true }) cover: string;
  @CreateDateColumn() created_at: Date;
  @UpdateDateColumn() updated_at: Date;
  @OneToMany(() => Loan, loan => loan.book) loans: Loan[];
}
