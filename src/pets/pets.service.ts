import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DeepPartial } from 'typeorm';
import { Pet } from './entities/pet.entity';
import { MedicalRecord } from './entities/medical-record.entity';
import { Vaccine } from './entities/vaccine.entity';

@Injectable()
export class PetsService {
    constructor(
        @InjectRepository(Pet) private petsRepository: Repository<Pet>,
        @InjectRepository(MedicalRecord) private medicalRecordsRepository: Repository<MedicalRecord>,
        @InjectRepository(Vaccine) private vaccineRepository: Repository<Vaccine>,
    ) { }

    async findAll(user: any) {
        if (!user) return [];
        if (user.role === 'vet') {
            return this.petsRepository.find({ relations: ['medicalRecords', 'user'] });
        }
        return this.petsRepository.find({
            where: { user: { id: user.id } } as any,
            relations: ['medicalRecords', 'user'],
        });
    }

    async findOne(id: number, user: any) {
        const pet = await this.petsRepository.findOne({
            where: { id: id },
            relations: ['medicalRecords', 'user']
        });
        if (!pet) throw new NotFoundException('Hayvan bulunamadı.');
        if (user.role === 'vet' || (pet.user && pet.user.id === user.id)) return pet;
        throw new UnauthorizedException('Yetkiniz yok.');
    }

    async addMedicalRecord(petId: number, data: any, user: any) {

        if (user.role !== 'vet') throw new UnauthorizedException('Sadece veteriner ekleyebilir.');

        const pet = await this.petsRepository.findOne({ where: { id: petId } });
        if (!pet) throw new NotFoundException('Hayvan bulunamadı.');

        const weightValue = data.weightAtTime ? parseFloat(data.weightAtTime) : null;

        const recordData: DeepPartial<MedicalRecord> = {
            type: data.type ? data.type.trim() : 'Ziyaret',
            description: data.description,
            petId: petId,
            weightAtTime: weightValue,
            fileUrl: data.fileUrl || null,
            createdAt: new Date()
        };

        const newRecord = this.medicalRecordsRepository.create(recordData);
        const savedRecord = await this.medicalRecordsRepository.save(newRecord);

        if (String(data.type).toLowerCase().trim() === 'aşı') {
            await this.vaccineRepository.save({
                name: data.description || 'Genel Aşı',
                periodMonths: 0,
                date: new Date().toISOString().split('T')[0],
                pet: { id: petId }
            });
        }

        if (weightValue !== null) {
            await this.petsRepository.update(petId, { weight: weightValue.toString() });
        }

        return savedRecord;
    }

    async getMedicalRecords(petId: number, type?: string) {
        const where: any = { petId: petId };
        if (type) where.type = type;
        return this.medicalRecordsRepository.find({ where, order: { id: 'DESC' } });
    }

    async deleteMedicalRecord(recordId: number, user: any) {
        if (user.role !== 'vet') throw new UnauthorizedException('Yetki yok.');
        await this.medicalRecordsRepository.delete(recordId);
        return { message: 'Silindi' };
    }

    async create(createPetDto: any, user: any) {
        const newPet = this.petsRepository.create({ ...createPetDto, user: user });
        return this.petsRepository.save(newPet);
    }

    async update(id: number, updatePetDto: any, user: any) {
        if (user.role !== 'vet') throw new UnauthorizedException('Yetki yok.');
        await this.petsRepository.update(id, updatePetDto);
        return this.findOne(id, user);
    }
}