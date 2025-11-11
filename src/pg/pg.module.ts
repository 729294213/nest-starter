import { Module } from '@nestjs/common';
import { pgService } from './pg.service';

@Module({
  imports: [],
  exports: [pgService],
  providers: [pgService],
})
export class pgModule {}
