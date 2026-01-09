import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Pet } from './pet.entity';

@Entity('vaccines')
export class Vaccine {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    date: string;

    @Column({ default: 'Bekliyor' })
    status: string;

    @ManyToOne(() => Pet, (pet) => pet.vaccines)
    pet: Pet;
}