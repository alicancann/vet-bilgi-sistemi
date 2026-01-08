import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HealthRecord } from './entities/health-record.entity';

@Injectable()
export class HealthRecordsService {
    constructor(
        @InjectRepository(HealthRecord)
        private hrRepository: Repository<HealthRecord>,
    ) { }

    async create(diagnosis: string, treatment: string, petId: number) {
        const newRecord = this.hrRepository.create({
            diagnosis,
            treatment,
            pet: { id: petId } as any,
        });
        return await this.hrRepository.save(newRecord);
    }

    async findByPet(petId: number) {
        return await this.hrRepository.find({
            where: { pet: { id: petId } },
            relations: ['pet'],
        });
    }
}