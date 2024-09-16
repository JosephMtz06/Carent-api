import { Test, TestingModule } from '@nestjs/testing';
import { EvaluationsPromotionsController } from './evaluations-promotions.controller';

describe('EvaluationsPromotionsController', () => {
  let controller: EvaluationsPromotionsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EvaluationsPromotionsController],
    }).compile();

    controller = module.get<EvaluationsPromotionsController>(EvaluationsPromotionsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
