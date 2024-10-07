import { Test, TestingModule } from '@nestjs/testing';
import { FilterProjectHoursService } from './filter-project-hours.service';

describe('FilterProjectHoursService', () => {
  let service: FilterProjectHoursService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [FilterProjectHoursService],
    }).compile();

    service = module.get<FilterProjectHoursService>(FilterProjectHoursService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
