import { IsString, IsInt, Min, Max } from 'class-validator';

export class CreateStudyPlanDto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsString()
  subject: string;

  @IsInt()
  @Min(1)
  @Max(90)
  durationDays: number;
}

export class UpdateProgressDto {
  @IsInt()
  @Min(0)
  @Max(100)
  completionScore: number;

  @IsString()
  quizResult: string; // "pass" or "fail"
}

export class QuizDto {
  @IsString()
  topic: string;

  @IsString()
  planId: string;
}
