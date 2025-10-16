// auth.service.ts: Logique d'auth: register, login, refresh, Google OAuth stub
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { JwtService } from '@nestjs/jwt';
import { LoginDto, RegisterDto } from './dto';
import Redis from 'ioredis';
import { Inject } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User) private readonly users: Repository<User>,
    private readonly jwt: JwtService,
    @Inject('REDIS_CLIENT') private readonly redis: Redis,
  ) {}

  private signTokens(user: User) {
    const payload = { sub: user.id, email: user.email, role: user.role };
    const accessToken = this.jwt.sign(payload, { expiresIn: '15m' });
    const refreshToken = this.jwt.sign(payload, {
      expiresIn: '7d',
      secret: process.env.JWT_REFRESH_SECRET || 'dev_refresh',
    });
    // Store refresh token in Redis with TTL 7d
    this.redis.set(`refresh:${user.id}:${refreshToken}`, '1', 'EX', 7 * 24 * 3600);
    return { accessToken, refreshToken };
    
  }

  async register(dto: RegisterDto) {
    const existing = await this.users.findOne({ where: { email: dto.email.toLowerCase() } });
    if (existing) throw new UnauthorizedException('Email déjà utilisé');
    const user = this.users.create({
      email: dto.email,
      name: dto.name,
      dob: dto.dob ?? null,
      gender: dto.gender ?? null,
      role: 'user',
      consent: dto.consent ?? { healthData: false, marketing: false },
    });
    const salt = await bcrypt.genSalt(10);
    user.passwordHash = await bcrypt.hash(dto.password, salt);
    await this.users.save(user);
    // TODO: envoyer email de confirmation (stub)
    return { id: user.id, email: user.email, name: user.name };
  }

  async validateUser(email: string, password: string): Promise<User | null> {
    const user = await this.users.findOne({ where: { email: email.toLowerCase() } });
    if (!user) return null;
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return null;
    return user;
  }

  async login(dto: LoginDto) {
    const user = await this.validateUser(dto.email, dto.password);
    if (!user) throw new UnauthorizedException('Identifiants invalides');
    return this.signTokens(user);
  }

  async refresh(refreshToken: string) {
    try {
      const payload: any = this.jwt.verify(refreshToken, {
        secret: process.env.JWT_REFRESH_SECRET || 'dev_refresh',
      });
      const key = `refresh:${payload.sub}:${refreshToken}`;
      const exists = await this.redis.get(key);
      if (!exists) throw new Error('refresh invalid');
      const user = await this.users.findOneOrFail({ where: { id: payload.sub } });
      return this.signTokens(user);
    } catch (e) {
      throw new UnauthorizedException('Refresh token invalide');
    }
  }

  async googleOAuth(tokenId: string) {
    // TODO: validate with Google token; for MVP stub basic flow
    // Accept any non-empty token for stub and create/find user
    if (!tokenId) throw new UnauthorizedException('Token invalide');
    const email = `google_${tokenId}@example.test`;
    let user = await this.users.findOne({ where: { email } });
    if (!user) {
      user = this.users.create({ email, name: 'Google User', passwordHash: '', role: 'user' });
      await this.users.save(user);
    }
    return this.signTokens(user);
  }
}
