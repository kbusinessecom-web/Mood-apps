/**
 * Authentication Service
 * Handles user registration, login, JWT token generation, and OAuth integration
 * Implements secure password hashing and refresh token rotation
 */

import {
  Injectable,
  UnauthorizedException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User, UserRole } from '../../entities/user.entity';
import { AuditLog, AuditAction } from '../../entities/audit-log.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(AuditLog)
    private auditLogRepository: Repository<AuditLog>,
    private jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto, ip?: string) {
    const { email, password, name, dob, gender } = registerDto;

    // Check if user exists
    const existingUser = await this.usersRepository.findOne({ where: { email } });
    if (existingUser) {
      throw new ConflictException('Email already registered');
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10);

    // Create user with initial consent (all false, user must opt-in during onboarding)
    const user = this.usersRepository.create({
      email,
      passwordHash,
      name,
      dob,
      gender,
      role: UserRole.USER,
      consent: {
        healthDataCollection: false,
        marketingEmails: false,
        analyticsTracking: false,
        dataSharing: false,
        consentDate: new Date(),
      },
    });

    const savedUser = await this.usersRepository.save(user);

    // Audit log
    await this.createAuditLog(savedUser.id, AuditAction.USER_CREATED, ip, {
      email: savedUser.email,
    });

    // Generate tokens
    const tokens = await this.generateTokens(savedUser);

    return {
      user: this.sanitizeUser(savedUser),
      ...tokens,
    };
  }

  async login(loginDto: LoginDto, ip?: string) {
    const { email, password } = loginDto;

    const user = await this.usersRepository.findOne({ where: { email } });
    if (!user || user.isDeleted) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // OAuth users don't have password
    if (!user.passwordHash) {
      throw new UnauthorizedException('Please login with your OAuth provider');
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Audit log
    await this.createAuditLog(user.id, AuditAction.USER_LOGIN, ip);

    // Generate tokens
    const tokens = await this.generateTokens(user);

    return {
      user: this.sanitizeUser(user),
      ...tokens,
    };
  }

  async refreshTokens(refreshToken: string) {
    try {
      const payload = this.jwtService.verify(refreshToken, {
        secret: process.env.JWT_REFRESH_SECRET || 'changeme_refresh',
      });

      const user = await this.usersRepository.findOne({ where: { id: payload.sub } });
      if (!user || user.isDeleted || user.refreshToken !== refreshToken) {
        throw new UnauthorizedException('Invalid refresh token');
      }

      return this.generateTokens(user);
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  async oauthLogin(profile: any, provider: string, ip?: string) {
    const email = profile.emails?.[0]?.value;
    if (!email) {
      throw new BadRequestException('Email not provided by OAuth provider');
    }

    let user = await this.usersRepository.findOne({
      where: [
        { email },
        { oauthProvider: provider, oauthProviderId: profile.id },
      ],
    });

    if (!user) {
      // Create new user from OAuth
      user = this.usersRepository.create({
        email,
        name: profile.displayName || email.split('@')[0],
        oauthProvider: provider,
        oauthProviderId: profile.id,
        emailVerified: true,
        role: UserRole.USER,
        consent: {
          healthDataCollection: false,
          marketingEmails: false,
          analyticsTracking: false,
          dataSharing: false,
          consentDate: new Date(),
        },
      });

      user = await this.usersRepository.save(user);

      await this.createAuditLog(user.id, AuditAction.USER_CREATED, ip, {
        provider,
      });
    }

    await this.createAuditLog(user.id, AuditAction.USER_LOGIN, ip, { provider });

    const tokens = await this.generateTokens(user);

    return {
      user: this.sanitizeUser(user),
      ...tokens,
    };
  }

  private async generateTokens(user: User) {
    const payload = { email: user.email, sub: user.id, role: user.role };

    const accessToken = this.jwtService.sign(payload);
    const refreshToken = this.jwtService.sign(payload, {
      secret: process.env.JWT_REFRESH_SECRET || 'changeme_refresh',
      expiresIn: process.env.JWT_REFRESH_EXPIRATION || '7d',
    });

    // Store refresh token (in production, use Redis)
    await this.usersRepository.update(user.id, { refreshToken });

    return {
      accessToken,
      refreshToken,
    };
  }

  private sanitizeUser(user: User) {
    const { passwordHash, refreshToken, ...sanitized } = user;
    return sanitized;
  }

  private async createAuditLog(
    userId: string,
    action: AuditAction,
    ip?: string,
    meta?: any,
  ) {
    const log = this.auditLogRepository.create({
      userId,
      action,
      ip,
      meta,
    });
    await this.auditLogRepository.save(log);
  }

  async validateUser(userId: string): Promise<User> {
    const user = await this.usersRepository.findOne({ where: { id: userId } });
    if (!user || user.isDeleted) {
      throw new UnauthorizedException();
    }
    return user;
  }
}
