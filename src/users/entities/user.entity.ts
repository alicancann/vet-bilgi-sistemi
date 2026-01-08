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

    // ROL ALANI: 'pet_owner' yerine 'owner' olarak güncellendi
    @Column({ default: 'owner' })
    role: string;

    // VETERİNER KODU: Sadece veterinerler için dolu, diğerleri için boş (null) kalabilir
    @Column({ nullable: true })
    vetCode: string;

    // Bir kullanıcının birden fazla hayvanı olabilir (Bire-Çok İlişkisi)
    @OneToMany(() => Pet, (pet) => pet.user) // pet.owner yerine pet.user olarak güncelledik (isimlendirme uyumu için)
    pets: Pet[];
}