import { Test, TestingModule } from '@nestjs/testing';
import { StudyPlansController } from './study-plans.controller';
import { StudyPlansService } from './study-plans.service';

describe('StudyPlansController', () => {
  let controller: StudyPlansController;
  let service: StudyPlansService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [StudyPlansController],
      providers: [
        {
          provide: StudyPlansService,
          useValue: {
            create: jest.fn().mockResolvedValue({
              id: '1',
              title: 'React Basics',
              subject: 'React',
              durationDays: 7,
            }),
            findAll: jest.fn().mockResolvedValue([]),
            findById: jest.fn().mockResolvedValue({
              id: '1',
              title: 'React Basics',
            }),
            logSession: jest.fn().mockResolvedValue({
              id: '1',
              topic: 'Components',
              completionScore: 85,
            }),
            getQuiz: jest.fn().mockResolvedValue([]),
            getSpacedRepetitionRecommendations: jest.fn().mockResolvedValue([]),
            delete: jest.fn().mockResolvedValue(true),
          },
        },
      ],
    }).compile();

    controller = module.get<StudyPlansController>(StudyPlansController);
    service = module.get<StudyPlansService>(StudyPlansService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a study plan', async () => {
      const dto = {
        title: 'React Basics',
        subject: 'React',
        description: 'Learn React fundamentals',
        durationDays: 7,
      };

      const result = await controller.create(dto);
      expect(service.create).toHaveBeenCalledWith(dto);
      expect(result.id).toBe('1');
    });
  });

  describe('findAll', () => {
    it('should return all study plans', async () => {
      const result = await controller.findAll();
      expect(service.findAll).toHaveBeenCalled();
      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe('logSession', () => {
    it('should log a study session', async () => {
      const dto = {
        topic: 'Components',
        durationMinutes: 45,
        completionScore: 85,
        quizResult: 'pass',
      };

      const result = await controller.logSession('1', dto);
      expect(service.logSession).toHaveBeenCalled();
      expect(result.completionScore).toBe(85);
    });
  });
});
