import { Module } from '@nestjs/common';
import { PersonController } from './person.controller';
import { PersonService } from './person.service';
import { pgService } from '../pg/pg.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Person } from '../entity/user.entity';
import { Photo } from '../entity/photo.entity';
@Module({
  imports: [TypeOrmModule.forFeature([Person, Photo])],
  controllers: [PersonController],
  providers: [PersonService, pgService],
})
export class PersonModule {}
