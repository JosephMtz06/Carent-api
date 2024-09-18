import { Test, TestingModule } from '@nestjs/testing';
import { EvaluationsProjectsController } from './evaluations-projects.controller';

describe('EvaluationsProjectsController', () => {
  let controller: EvaluationsProjectsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EvaluationsProjectsController],
    }).compile();

    controller = module.get<EvaluationsProjectsController>(EvaluationsProjectsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
