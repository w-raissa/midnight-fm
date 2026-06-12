import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';
export declare class AuthService {
    private readonly usersService;
    private readonly jwtService;
    constructor(usersService: UsersService, jwtService: JwtService);
    register(dto: RegisterDto): Promise<{
        access_token: string;
    }>;
    login(dto: LoginDto): Promise<{
        access_token: string;
    }>;
    getMe(userId: string): Promise<{
        id: string;
        email: string;
        username: string;
        avatarUrl: string | null;
        bio: string | null;
        level: import("@prisma/client").$Enums.UserLevel;
        isPublic: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    private signToken;
    private sanitizeUser;
}
