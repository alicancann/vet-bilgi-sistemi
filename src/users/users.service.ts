import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private usersRepository: Repository<User>,
    ) { }

    async findOneByEmail(email: string): Promise<User | null> {
        return await this.usersRepository.findOne({ where: { email } });
    }

    async create(userData: any): Promise<User> {
        if (userData.password) {
            const salt = await bcrypt.genSalt(10);
            userData.password = await bcrypt.hash(userData.password, salt);
        }

        const newUser = this.usersRepository.create(userData as User);
        return await this.usersRepository.save(newUser);
    }

    async update(id: number, updateData: any): Promise<User> {
        const user = await this.usersRepository.findOne({ where: { id } as any });
        if (!user) throw new NotFoundException('Kullanıcı bulunamadı.');

        if (updateData.password && updateData.password.trim() !== "") {
            const salt = await bcrypt.genSalt(10);
            updateData.password = await bcrypt.hash(updateData.password, salt);
        } else {
            delete updateData.password;
        }

        await this.usersRepository.update(id, updateData);

        const updatedUser = await this.usersRepository.findOne({ where: { id } as any });
        if (!updatedUser) throw new NotFoundException('Güncelleme sonrası kullanıcıya ulaşılamadı.');
        return updatedUser;
    }
}