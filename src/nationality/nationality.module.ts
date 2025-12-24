import { Module } from '@nestjs/common';
import { NationalityController } from './nationality.controller';
import { NationalityService } from './nationality.service';
import { AiModule } from '../ai/ai.module';

@Module({
  imports: [AiModule],
  controllers: [NationalityController],
  providers: [NationalityService],
  exports: [NationalityService],
})
export class NationalityModule {}

