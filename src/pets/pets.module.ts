import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PetsService } from './pets.service';
import { PetsController } from './pets.controller';
import { Pet } from './entities/pet.entity';
import { Vaccine } from './entities/vaccine.entity';
import { MedicalRecord } from './entities/medical-record.entity'; // Import ekle

@Module({
    imports: [TypeOrmModule.forFeature([Pet, Vaccine, MedicalRecord])], // Buraya ekle
    controllers: [PetsController],
    providers: [PetsService],
})
export class PetsModule { }