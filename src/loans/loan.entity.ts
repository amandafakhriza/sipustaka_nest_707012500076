import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../users/user.entity';
import { Book } from '../books/book.entity';

@Entity('loans')
export class Loan {
  @PrimaryGeneratedColumn() id: number;
  @Column({ type: 'int' }) book_id: number;
  @Column({ type: 'int' }) user_id: number;
  @Column({ type: 'date' }) tanggal_pinjam: string;
  @Column({ type: 'date', nullable: true }) tanggal_kembali: string;
  @Column({ type: 'enum', enum: ['Dipinjam', 'Dikembalikan'], default: 'Dipinjam' }) status: string;
  @CreateDateColumn() created_at: Date;
  @UpdateDateColumn() updated_at: Date;
  @ManyToOne(() => Book, book => book.loans, { onDelete: 'CASCADE' }) @JoinColumn({ name: 'book_id' }) book: Book;
  @ManyToOne(() => User, user => user.loans, { onDelete: 'CASCADE' }) @JoinColumn({ name: 'user_id' }) user: User;
}
