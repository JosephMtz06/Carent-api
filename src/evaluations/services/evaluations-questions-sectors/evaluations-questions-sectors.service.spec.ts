import { Test, TestingModule } from '@nestjs/testing';
import { EvaluationsQuestionsSectorsService } from './evaluations-questions-sectors.service';

describe('EvaluationsQuestionsSectorsService', () => {
  let service: EvaluationsQuestionsSectorsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EvaluationsQuestionsSectorsService],
    }).compile();

    service = module.get<EvaluationsQuestionsSectorsService>(EvaluationsQuestionsSectorsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
