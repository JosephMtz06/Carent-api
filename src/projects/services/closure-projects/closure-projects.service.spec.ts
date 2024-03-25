import { Test, TestingModule } from '@nestjs/testing';
import { ClosureProjectsService } from './closure-projects.service';

describe('ClosureProjectsService', () => {
  let service: ClosureProjectsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ClosureProjectsService],
    }).compile();

    service = module.get<ClosureProjectsService>(ClosureProjectsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
