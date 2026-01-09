import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PetsModule } from './pets/pets.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';

import { User } from './users/entities/user.entity';
import { Pet } from './pets/entities/pet.entity';
import { Vaccine } from './pets/entities/vaccine.entity';
import { MedicalRecord } from './pets/entities/medical-record.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mssql',
      host: 'localhost',
      port: 1433,
      database: 'PetNabizDB',
      username: 'OdevKullanici',
      password: 'Odev123!',
      options: {
        encrypt: false,
        trustServerCertificate: true,
      },
      entities: [User, Pet, Vaccine, MedicalRecord],
      synchronize: true,
    }),
    UsersModule,
    AuthModule,
    PetsModule,
  ],
})
export class AppModule { }