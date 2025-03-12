import { Test, TestingModule } from '@nestjs/testing';
import { IntervalEvalService } from './interval-eval.service';

describe('IntervalEvalService', () => {
  let service: IntervalEvalService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [IntervalEvalService],
    }).compile();

    service = module.get<IntervalEvalService>(IntervalEvalService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
