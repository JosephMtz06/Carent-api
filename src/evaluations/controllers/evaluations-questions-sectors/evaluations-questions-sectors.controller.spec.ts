import { Test, TestingModule } from '@nestjs/testing';
import { EvaluationsQuestionsSectorsController } from './evaluations-questions-sectors.controller';

describe('EvaluationsQuestionsSectorsController', () => {
  let controller: EvaluationsQuestionsSectorsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EvaluationsQuestionsSectorsController],
    }).compile();

    controller = module.get<EvaluationsQuestionsSectorsController>(EvaluationsQuestionsSectorsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
