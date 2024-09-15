import { Test, TestingModule } from '@nestjs/testing';
import { EvaluationsPeriodsController } from './evaluations-periods.controller';

describe('EvaluationsPeriodsController', () => {
  let controller: EvaluationsPeriodsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EvaluationsPeriodsController],
    }).compile();

    controller = module.get<EvaluationsPeriodsController>(EvaluationsPeriodsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
