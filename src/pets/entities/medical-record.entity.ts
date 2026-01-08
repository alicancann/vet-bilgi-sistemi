import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Pet } from './pet.entity';

@Entity('medical_records')
export class MedicalRecord {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    type: string;

    @Column({ type: 'text', nullable: true })
    description: string;

    @Column({ nullable: true })
    fileUrl: string;

    // Kilo verisi burada 'decimal' veya 'float' olmalı
    @Column({ type: 'float', nullable: true })
    weightAtTime: number | null;

    @CreateDateColumn()
    createdAt: Date;

    @ManyToOne(() => Pet, (pet) => pet.medicalRecords)
    pet: Pet;
}