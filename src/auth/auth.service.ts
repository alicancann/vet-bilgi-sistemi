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

        // --- ROL STANDARTLAŞTIRMA VE VETCODE MANTIĞI ---
        // Eğer kullanıcı 'pet_owner' olarak gelirse bunu 'owner' olarak düzeltiyoruz
        let finalRole = role;
        if (role === 'pet_owner') {
            finalRole = 'owner';
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        // Kullanıcıyı oluştururken düzenlenmiş verileri gönderiyoruz
        const newUser = await this.usersService.create({
            ...registerDto,
            password: hashedPassword,
            role: finalRole, // Standart rol (owner veya vet)
            // Sadece veterinerse vetCode ekle, değilse null bırak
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

        // BCrypt hash kontrolü
        if (user.password.startsWith('$2b$')) {
            isMatch = await bcrypt.compare(password, user.password);
        } else {
            // Eski tip düz metin şifre kontrolü
            isMatch = user.password === password;
        }

        if (!isMatch) {
            throw new UnauthorizedException('Şifre yanlış!');
        }

        // Token içine rol bilgisini de ekliyoruz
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