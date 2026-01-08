import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Pet } from '../../pets/entities/pet.entity';

@Entity('health_records')
export class HealthRecord {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    diagnosis: string;

    @Column('text')
    treatment: string;

    @Column({ type: 'datetime', default: () => 'GETDATE()' })
    visitDate: Date;

    @ManyToOne(() => Pet, (pet) => pet.medicalRecords)
    pet: Pet;
}