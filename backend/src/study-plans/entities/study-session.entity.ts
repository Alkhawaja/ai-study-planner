import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, ForeignKey } from 'typeorm';
import { StudyPlan } from './study-plan.entity';

@Entity('study_sessions')
export class StudySession {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => StudyPlan, plan => plan.sessions)
  plan: StudyPlan;

  @Column()
  topic: string;

  @Column('int')
  durationMinutes: number;

  @Column('int', { default: 0 })
  completionScore: number; // 0-100 from quiz

  @Column('varchar', { nullable: true })
  quizResult: string; // "pass" or "fail"

  @CreateDateColumn()
  completedAt: Date;
}
