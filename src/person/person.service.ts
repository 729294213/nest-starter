import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Person } from '../entity/user.entity';
import { Photo } from '../entity/photo.entity';

@Injectable()
export class PersonService {
  constructor(
    @InjectRepository(Person)
    private readonly personRepository: Repository<Person>,
    @InjectRepository(Photo)
    private readonly photoRepository: Repository<Photo>
  ) {}

  async getPersonList(): Promise<Person[]> {
    return this.personRepository.find({
      relations: ['photos']
    });
  }

  async addPerson(personData: { userName: string; password: string; status: boolean; photoUrl?: string }): Promise<Person> {
    console.log('Adding person:', personData);
    const person = this.personRepository.create({
      userName: personData.userName,
      password: personData.password,
      status: personData.status
    });

    const savedPerson = await this.personRepository.save(person);

    if (personData.photoUrl) {
      const photo = this.photoRepository.create({
        url: personData.photoUrl,
        personId: savedPerson.id
      });
      await this.photoRepository.save(photo);
    }

    const result = await this.personRepository.findOne({
      where: { id: savedPerson.id },
      relations: ['photos']
    });
    return result!;
  }
}
