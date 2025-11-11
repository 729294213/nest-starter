import { Controller, Get } from '@nestjs/common';
import { DetailService } from './detail.service';
import { pgService } from '../pg/pg.service';
import { ConfigService } from '@nestjs/config';

@Controller('/detail')
export class DetailController {
  constructor(private readonly detail: DetailService, private readonly configService:ConfigService) {}

  // @Get()
  // getHello(): string {
  //   this.pg.query();
  //   return 'Hello detail!';
  // }
  
  @Get(':id')
  getHello(): string {
    console.log(process.env.db_host);
    console.log(this.configService.get('dataBaseConfig').ppap);
    return 'Hello detail!';
  }
}
