import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { PersonService } from './person.service';
import { Person } from '../entity/user.entity';

class CreatePersonDto {
  userName: string;
  password: string;
  status: boolean;
  photoUrl?: string;
}

@Controller('/person')
export class PersonController {
  constructor(private readonly personService: PersonService) {}

  @Get('/getPerson')
  async getPerson(): Promise<Person[]> {
    return await this.personService.getPersonList();
  }

  @Post('/addPerson')
  async addPerson(@Query() createPersonDto: CreatePersonDto): Promise<Person> {
    return await this.personService.addPerson(createPersonDto);
  }
}
