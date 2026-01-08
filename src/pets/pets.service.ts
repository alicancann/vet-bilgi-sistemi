import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DeepPartial } from 'typeorm';
import { Pet } from './entities/pet.entity';
import { MedicalRecord } from './entities/medical-record.entity';
import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class PetsService {
    constructor(
        @InjectRepository(Pet) private petsRepository: Repository<Pet>,
        @InjectRepository(MedicalRecord) private medicalRecordsRepository: Repository<MedicalRecord>,
    ) { }

    async findAll(user: any) {
        if (!user) return [];

        if (user.role === 'vet') {
            return this.petsRepository.find({
                relations: ['medicalRecords', 'user'],
            });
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

        if (user.role === 'vet') {
            return pet;
        }

        if (pet.user && pet.user.id !== user.id) {
            throw new UnauthorizedException('Bu hayvanın bilgilerini görme yetkiniz yok.');
        }

        return pet;
    }

    async addMedicalRecord(petId: number, data: any, user: any) {
        // findOne ile yetki kontrolü yapılır
        const pet = await this.findOne(petId, user);

        const weightValue = data.weightAtTime ? parseFloat(data.weightAtTime) : null;

        const recordData: DeepPartial<MedicalRecord> = {
            // Frontend'den gelen 'type' verisini olduğu gibi ama temizleyerek alıyoruz
            type: data.type ? data.type.trim() : 'Ziyaret',
            description: data.description,
            fileUrl: data.fileUrl || null,
            weightAtTime: (weightValue === null || isNaN(weightValue)) ? null : weightValue,
            pet: pet,
            // Kayıt anında tarih hatası oluşmaması için garantiye alıyoruz
            createdAt: data.createdAt ? new Date(data.createdAt) : new Date()
        };

        const newRecord = this.medicalRecordsRepository.create(recordData);
        const savedRecord = await this.medicalRecordsRepository.save(newRecord);

        // Kayıt başarılıysa kilo bilgisini ana tabloda güncelle
        if (weightValue !== null && !isNaN(weightValue)) {
            pet.weight = weightValue.toString();
            await this.petsRepository.save(pet);
        }

        return savedRecord;
    }

    async getMedicalRecords(petId: number, type?: string) {
        const where: any = { pet: { id: petId } };
        if (type) where.type = type;

        return this.medicalRecordsRepository.find({
            where,
            order: { createdAt: 'DESC' }
        });
    }

    async update(id: number, updatePetDto: any, user: any) {
        await this.findOne(id, user);
        await this.petsRepository.update(id, updatePetDto);
        return this.findOne(id, user);
    }

    async create(createPetDto: any, user: any) {
        const newPet = this.petsRepository.create({
            ...createPetDto,
            user: user
        });
        return this.petsRepository.save(newPet);
    }
}