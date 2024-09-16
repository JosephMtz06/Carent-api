import { Test, TestingModule } from '@nestjs/testing';
import { EvaluationsPromotionsService } from './evaluations-promotions.service';

describe('EvaluationsPromotionsService', () => {
  let service: EvaluationsPromotionsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EvaluationsPromotionsService],
    }).compile();

    service = module.get<EvaluationsPromotionsService>(EvaluationsPromotionsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
