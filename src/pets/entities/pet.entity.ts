import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Vaccine } from './vaccine.entity';
import { MedicalRecord } from './medical-record.entity';

@Entity('pets')
export class Pet {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    type: string;

    @Column({ nullable: true })
    breed: string;

    @Column({ type: 'int', nullable: true })
    age: number;

    @Column({ nullable: true })
    weight: string;

    @Column({ nullable: true })
    ownerId: number;

    @ManyToOne(() => User, (user) => user.pets)
    @JoinColumn({ name: 'ownerId' })
    owner: User;

    // Aşı İlişkisi
    @ManyToOne(() => User, (user) => user.pets)
    user: User;

    @OneToMany(() => MedicalRecord, (record) => record.pet)
    medicalRecords: MedicalRecord[];

    // Eğer aşılar için hala hata alıyorsan bunu da ekle:
    @OneToMany(() => Vaccine, (vaccine) => vaccine.pet)
    vaccines: Vaccine[];
}