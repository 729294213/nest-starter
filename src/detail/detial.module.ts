import { Module } from '@nestjs/common';
import { DetailController } from './detail.controller';
import { DetailService } from './detail.service';
import { pgService } from '../pg/pg.service'; // Import pgService if needed
@Module({
  imports: [],
  controllers: [DetailController],
  providers: [DetailService, pgService], // Register pgService if it's used in DetailController
})
export class DetailModule {}
