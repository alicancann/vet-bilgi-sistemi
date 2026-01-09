import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, JoinColumn } from 'typeorm';
import { Pet } from './pet.entity';

@Entity('health_records')
export class MedicalRecord {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ name: 'diagnosis', nullable: true })
    type: string;

    @Column({ type: 'text', name: 'treatment', nullable: true })
    description: string;

    @Column({ nullable: true })
    fileUrl: string;

    @Column({ type: 'float', name: 'weightAtTime', nullable: true })
    weightAtTime: number | null;

    @CreateDateColumn({ name: 'visitDate', nullable: true })
    createdAt: Date;

    @ManyToOne(() => Pet, (pet) => pet.medicalRecords, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'petId' })
    pet: Pet;

    @Column({ nullable: true })
    petId: number;
}