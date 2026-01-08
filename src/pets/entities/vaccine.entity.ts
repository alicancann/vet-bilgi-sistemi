import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Pet } from './pet.entity'; // Pet'in bulunduğu yolu doğru verdiğinden emin ol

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

    // ManyToOne: Birçok aşı bir hayvana ait olabilir.
    @ManyToOne(() => Pet, (pet) => pet.vaccines)
    pet: Pet;
}