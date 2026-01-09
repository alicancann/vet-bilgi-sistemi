import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Pet } from '../../pets/entities/pet.entity';

@Entity('users')
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    fullName: string;

    @Column({ unique: true })
    email: string;

    @Column()
    password: string;

    @Column({ default: 'owner' })
    role: string;

    @Column({ nullable: true })
    vetCode: string;

    @OneToMany(() => Pet, (pet) => pet.user)
    pets: Pet[];
}