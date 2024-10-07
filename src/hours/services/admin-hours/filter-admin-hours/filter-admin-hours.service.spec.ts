import { Test, TestingModule } from '@nestjs/testing';
import { FilterAdminHoursService } from './filter-admin-hours.service';

describe('FilterAdminHoursService', () => {
  let service: FilterAdminHoursService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [FilterAdminHoursService],
    }).compile();

    service = module.get<FilterAdminHoursService>(FilterAdminHoursService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
