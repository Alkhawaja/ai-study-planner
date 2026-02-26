import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { StudyPlan } from './entities/study-plan.entity';
import { StudySession } from './entities/study-session.entity';
import { CreateStudyPlanDto, UpdateProgressDto } from './dto/study-plan.dto';
import { GeminiService } from '../gemini/gemini.service';

/**
 * Study plans service - manages study plan creation, progress tracking, and spaced repetition
 */
@Injectable()
export class StudyPlansService {
  constructor(
    @InjectRepository(StudyPlan)
    private planRepository: Repository<StudyPlan>,
    @InjectRepository(StudySession)
    private sessionRepository: Repository<StudySession>,
    private geminiService: GeminiService,
  ) {}

  /**
   * Create a new study plan with AI-generated schedule
   */
  async create(dto: CreateStudyPlanDto): Promise<StudyPlan> {
    const schedule = await this.geminiService.generateSchedule(
      dto.subject,
      dto.description,
      dto.durationDays,
    );

    const goals = await this.geminiService.generateLearningGoals(dto.subject);

    const progressTracking = {};
    for (const day in schedule) {
      if (schedule[day] && schedule[day].topic) {
        progressTracking[schedule[day].topic] = 0;
      }
    }

    const plan = this.planRepository.create({
      title: dto.title,
      description: dto.description,
      subject: dto.subject,
      durationDays: dto.durationDays,
      schedule,
      learningGoals: goals,
      progressTracking,
      completionPercentage: 0,
    });

    return this.planRepository.save(plan);
  }

  /**
   * Get all study plans
   */
  async findAll(): Promise<StudyPlan[]> {
    return this.planRepository.find({
      relations: ['sessions'],
      order: { createdAt: 'DESC' },
    });
  }

  /**
   * Get a specific study plan
   */
  async findById(id: string): Promise<StudyPlan> {
    const plan = await this.planRepository.findOne({
      where: { id },
      relations: ['sessions'],
    });

    if (!plan) {
      throw new NotFoundException('Study plan not found');
    }

    return plan;
  }

  /**
   * Log a study session and update progress
   */
  async logSession(
    planId: string,
    topic: string,
    durationMinutes: number,
    score: number,
    quizResult: string,
  ): Promise<StudySession> {
    const plan = await this.findById(planId);

    const session = this.sessionRepository.create({
      plan,
      topic,
      durationMinutes,
      completionScore: score,
      quizResult,
    });

    await this.sessionRepository.save(session);

    // Update plan progress
    if (plan.progressTracking[topic] !== undefined) {
      plan.progressTracking[topic] = Math.min(score, 100);
    }

    const avgProgress =
      Object.values(plan.progressTracking).reduce((a: number, b: any) => a + (b || 0), 0) /
      Object.keys(plan.progressTracking).length;
    plan.completionPercentage = Math.round(avgProgress);

    await this.planRepository.save(plan);

    return session;
  }

  /**
   * Get quiz for a topic
   */
  async getQuiz(planId: string, topic: string): Promise<any[]> {
    await this.findById(planId); // Verify plan exists
    return this.geminiService.generateQuiz(topic);
  }

  /**
   * Get spaced repetition recommendations
   */
  async getSpacedRepetitionRecommendations(planId: string): Promise<string[]> {
    const plan = await this.findById(planId);
    const recommendations: string[] = [];

    const sessions = await this.sessionRepository.find({
      where: { plan: { id: planId } },
      order: { completedAt: 'DESC' },
    });

    const studiedTopics = new Map<string, Date>();
    sessions.forEach(s => {
      if (!studiedTopics.has(s.topic)) {
        studiedTopics.set(s.topic, s.completedAt);
      }
    });

    for (const [topic, lastDate] of studiedTopics) {
      const daysAgo = Math.floor(
        (new Date().getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24),
      );

      if (daysAgo >= 1) {
        const advice = await this.geminiService.getSpacedRepetitionAdvice(topic, daysAgo);
        if (advice.includes('recommend')) {
          recommendations.push(topic);
        }
      }
    }

    return recommendations;
  }

  /**
   * Delete a study plan
   */
  async delete(id: string): Promise<void> {
    const plan = await this.findById(id);
    await this.planRepository.remove(plan);
  }
}
