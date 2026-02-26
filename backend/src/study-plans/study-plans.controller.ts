import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { StudyPlansService } from './study-plans.service';
import { CreateStudyPlanDto, UpdateProgressDto, QuizDto } from './dto/study-plan.dto';

/**
 * Study plans controller - handles study plan CRUD and progress tracking endpoints
 */
@Controller('api/study-plans')
export class StudyPlansController {
  constructor(private readonly service: StudyPlansService) {}

  @Post()
  async create(@Body() dto: CreateStudyPlanDto) {
    /**
     * POST /api/study-plans
     * Create a new study plan with AI-generated schedule
     * Returns: StudyPlan with schedule, goals, and progress tracking
     */
    return this.service.create(dto);
  }

  @Get()
  async findAll() {
    /**
     * GET /api/study-plans
     * Retrieve all study plans
     * Returns: StudyPlan[]
     */
    return this.service.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: string) {
    /**
     * GET /api/study-plans/:id
     * Retrieve a specific study plan with sessions
     * Returns: StudyPlan with related sessions
     */
    return this.service.findById(id);
  }

  @Post(':id/log-session')
  async logSession(
    @Param('id') planId: string,
    @Body() dto: UpdateProgressDto & { topic: string; durationMinutes: number },
  ) {
    /**
     * POST /api/study-plans/:id/log-session
     * Log a completed study session and update progress
     * Returns: StudySession with completion score
     */
    return this.service.logSession(
      planId,
      dto.topic,
      dto.durationMinutes,
      dto.completionScore,
      dto.quizResult,
    );
  }

  @Post(':id/quiz')
  async getQuiz(@Param('id') planId: string, @Body() dto: { topic: string }) {
    /**
     * POST /api/study-plans/:id/quiz
     * Generate a quiz for a specific topic
     * Returns: Quiz questions array
     */
    return this.service.getQuiz(planId, dto.topic);
  }

  @Get(':id/spaced-repetition')
  async getSpacedRepetition(@Param('id') planId: string) {
    /**
     * GET /api/study-plans/:id/spaced-repetition
     * Get recommended topics for spaced repetition review
     * Returns: string[] of topic names to review
     */
    return this.service.getSpacedRepetitionRecommendations(planId);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(@Param('id') id: string) {
    /**
     * DELETE /api/study-plans/:id
     * Delete a study plan and all related sessions
     * Returns: 204 No Content
     */
    return this.service.delete(id);
  }
}
