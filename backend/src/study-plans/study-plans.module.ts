import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StudyPlansController } from './study-plans.controller';
import { StudyPlansService } from './study-plans.service';
import { StudyPlan } from './entities/study-plan.entity';
import { StudySession } from './entities/study-session.entity';
import { GeminiModule } from '../gemini/gemini.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([StudyPlan, StudySession]),
    GeminiModule,
  ],
  controllers: [StudyPlansController],
  providers: [StudyPlansService],
})
export class StudyPlanModule {}
