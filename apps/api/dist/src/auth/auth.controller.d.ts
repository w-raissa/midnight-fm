import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(dto: RegisterDto): Promise<{
        access_token: string;
    }>;
    login(dto: LoginDto): Promise<{
        access_token: string;
    }>;
    getMe(req: {
        user: {
            id: string;
        };
    }): Promise<{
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
}
