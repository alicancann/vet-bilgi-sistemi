import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService,
    ) { }

    async register(registerDto: any) {
        const { email, password, role, vetCode } = registerDto;
        const existingUser = await this.usersService.findOneByEmail(email);

        if (existingUser) {
            throw new BadRequestException('Bu e-posta zaten kayıtlı!');
        }

        let finalRole = role;
        if (role === 'pet_owner') {
            finalRole = 'owner';
        }

        // DİKKAT: Buradaki hashedPassword satırını sildik! 
        // Şifreyi UsersService.create kendi içinde hashleyeceği için 
        // buraya sadece düz şifreyi (password) gönderiyoruz.

        const newUser = await this.usersService.create({
            ...registerDto,
            password: password, // Düz şifre gidiyor, UsersService bunu şifreleyecek
            role: finalRole,
            vetCode: finalRole === 'vet' ? vetCode : null,
        });

        const payload = { email: newUser.email, sub: newUser.id, role: newUser.role };
        return {
            message: 'Başarıyla kayıt olundu',
            access_token: this.jwtService.sign(payload),
        };
    }

    async login(loginDto: any) {
        const { email, password } = loginDto;

        const user = await this.usersService.findOneByEmail(email);

        if (!user) {
            throw new UnauthorizedException('Kullanıcı bulunamadı!');
        }

        let isMatch = false;

        // Bcrypt ile başlayanları güvenli kontrol et, diğerlerini düz metin bak
        if (user.password.startsWith('$2b$')) {
            isMatch = await bcrypt.compare(password, user.password);
        } else {
            isMatch = user.password === password;
        }

        if (!isMatch) {
            throw new UnauthorizedException('Şifre yanlış!');
        }

        const payload = { email: user.email, sub: user.id, role: user.role };

        return {
            access_token: this.jwtService.sign(payload),
            user: {
                id: user.id,
                email: user.email,
                fullName: user.fullName,
                role: user.role
            }
        };
    }
}