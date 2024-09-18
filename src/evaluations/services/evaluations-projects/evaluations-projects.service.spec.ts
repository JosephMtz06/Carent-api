import { Test, TestingModule } from '@nestjs/testing';
import { EvaluationsProjectsService } from './evaluations-projects.service';

describe('EvaluationsProjectsService', () => {
  let service: EvaluationsProjectsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EvaluationsProjectsService],
    }).compile();

    service = module.get<EvaluationsProjectsService>(EvaluationsProjectsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
