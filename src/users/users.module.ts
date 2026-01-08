import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from './users.service';
import { User } from './entities/user.entity';

@Module({
    imports: [TypeOrmModule.forFeature([User])], // Veritabanı tablosunu tanıtıyoruz
    providers: [UsersService], // Servisi bu modüle bağlıyoruz
    exports: [UsersService],   // AuthModule'ün UsersService'i görebilmesi için ŞART
})
export class UsersModule { }