import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  private revoked = new Set<string>();
  constructor(private users: UsersService, private jwt: JwtService) {}
  async register(dto: RegisterDto) {
    if (await this.users.findByEmail(dto.email)) throw new ConflictException({ message: 'Email sudah terdaftar' });
    const user = await this.users.create({ name: dto.name, email: dto.email, password: await bcrypt.hash(dto.password, 10) });
    return { message: 'Registrasi berhasil', user: { id: user.id, name: user.name, email: user.email } };
  }
  async login(dto: LoginDto) {
    const user = await this.users.findByEmail(dto.email);
    if (!user || !(await bcrypt.compare(dto.password, user.password))) throw new UnauthorizedException({ message: 'Email atau password salah' });
    const access_token = await this.jwt.signAsync({ sub: user.id, email: user.email });
    return { access_token, token_type: 'Bearer', user: { id: user.id, name: user.name, email: user.email } };
  }
  async me(payload: any) {
    if (this.revoked.has(payload.jti)) throw new UnauthorizedException({ message: 'Token sudah tidak berlaku, silakan login kembali' });
    const user = await this.users.findById(Number(payload.sub));
    if (!user) throw new UnauthorizedException({ message: 'Pengguna tidak ditemukan' });
    return { id: user.id, name: user.name, email: user.email };
  }
  logout(payload: any) {
    if (payload.jti) this.revoked.add(payload.jti);
    return { message: 'Logout berhasil' };
  }
  isRevoked(jti: string) { return !!jti && this.revoked.has(jti); }
}
