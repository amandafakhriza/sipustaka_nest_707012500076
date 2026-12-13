import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { Loan } from '../loans/loan.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn() id: number;
  @Column({ length: 255 }) name: string;
  @Column({ length: 255, unique: true }) email: string;
  @Column({ length: 255, select: false }) password: string;
  @CreateDateColumn() created_at: Date;
  @UpdateDateColumn() updated_at: Date;
  @OneToMany(() => Loan, loan => loan.user) loans: Loan[];
}
