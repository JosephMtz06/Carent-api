import { Test, TestingModule } from '@nestjs/testing';
import { EvaluationsPeriodsService } from './evaluations-periods.service';

describe('EvaluationsPeriodsService', () => {
  let service: EvaluationsPeriodsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EvaluationsPeriodsService],
    }).compile();

    service = module.get<EvaluationsPeriodsService>(EvaluationsPeriodsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
