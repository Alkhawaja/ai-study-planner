import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StudyPlanModule } from './study-plans/study-plans.module';
import { GeminiModule } from './gemini/gemini.module';
import { StudyPlan } from './study-plans/entities/study-plan.entity';
import { StudySession } from './study-plans/entities/study-session.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '3306'),
      username: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || 'password',
      database: process.env.DB_NAME || 'study_planner',
      entities: [StudyPlan, StudySession],
      synchronize: true,
    }),
    StudyPlanModule,
    GeminiModule,
  ],
})
export class AppModule {}
