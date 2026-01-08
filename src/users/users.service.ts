import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private usersRepository: Repository<User>,
    ) { }

    async findOneByEmail(email: string): Promise<any> {
        return await this.usersRepository.findOne({ where: { email } });
    }

    // users.service.ts içindeki create fonksiyonunu bununla değiştir:
    async create(userData: any): Promise<any> {
        // Gelen veride eksik alan var mı diye kontrol etmek için konsola yazdıralım
        console.log('Yeni kullanıcı kaydı geliyor:', userData);

        const newUser = this.usersRepository.create(userData);
        return await this.usersRepository.save(newUser);
    }
}