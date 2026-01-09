import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
// Eğer Pet entity'si farklı klasördeyse yolu buna göre güncelledik:
import { Pet } from '../../pets/entities/pet.entity';

@Entity('vaccines')
export class Vaccine {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    vaccineName: string;

    @Column({ default: 0 })
    periodMonths: number;

    @Column({ type: 'varchar', nullable: true }) // Tipini açıkça belirttik
    date: string;

    @ManyToOne(() => Pet)
    pet: Pet;
}