import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Photo } from './photo.entity'; // Assuming Photo entity is defined in photo.entity.ts  

@Entity()
export class Person {
  @PrimaryGeneratedColumn({
    type: 'int',
    name: 'id',
  })
  id: number;

    @Column({ 
        length: 255,
        type: 'varchar',
    })
    userName: string;

    @Column({ 
        length: 255,
        type: 'varchar',
    })
    password: string;

    @Column()
    status: boolean;

    @OneToMany(() => Photo, photo => photo.person)
    photos: Photo[];
}
