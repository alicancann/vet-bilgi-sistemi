import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PetsModule } from './pets/pets.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';

// Entity Importları
import { User } from './users/entities/user.entity';
import { Pet } from './pets/entities/pet.entity';
import { Vaccine } from './pets/entities/vaccine.entity';
import { MedicalRecord } from './pets/entities/medical-record.entity'; // Yolun doğruluğundan emin ol

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mssql', // Microsoft SQL Server kullandığın için burası doğru
      host: 'localhost',
      port: 1433,
      database: 'PetNabizDB',
      username: 'OdevKullanici',
      password: 'Odev123!',
      options: {
        encrypt: false,
        trustServerCertificate: true,
      },
      // Tüm tabloların burada listelenmesi şart:
      entities: [User, Pet, Vaccine, MedicalRecord],
      synchronize: true, // Geliştirme aşamasında tabloların otomatik oluşmasını sağlar
    }),
    UsersModule,
    AuthModule,
    PetsModule,
    // Eğer HealthRecordsModule ile MedicalRecord aynı şeyi yapıyorsa 
    // çakışma olmaması için birini tercih etmelisin.
  ],
})
export class AppModule { }