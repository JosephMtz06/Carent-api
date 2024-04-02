import { Test, TestingModule } from '@nestjs/testing';
import { ProjectHoursService } from './project-hours.service';

describe('ProjectHoursService', () => {
  let service: ProjectHoursService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProjectHoursService],
    }).compile();

    service = module.get<ProjectHoursService>(ProjectHoursService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
