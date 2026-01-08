import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('vaccines')
export class Vaccine {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    vaccineName: string;

    @Column()
    periodMonths: number;
}