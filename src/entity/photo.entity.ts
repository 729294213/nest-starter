import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Person } from './user.entity';

@Entity()
export class Photo {
    @PrimaryGeneratedColumn({
        type: 'int',
        name: 'id',
    })
    id: number;

    @Column({
        length: 255,
        type: 'varchar',
    })
    url: string;

    @ManyToOne(() => Person, person => person.photos, { cascade: true })
    @JoinColumn({ name: 'personId' })
    person: Person;

    @Column({ type: 'int' })
    personId: number;
}
