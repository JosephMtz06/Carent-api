import { Test, TestingModule } from '@nestjs/testing';
import { IntervalEvalController } from './interval-eval.controller';

describe('IntervalEvalController', () => {
  let controller: IntervalEvalController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [IntervalEvalController],
    }).compile();

    controller = module.get<IntervalEvalController>(IntervalEvalController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
