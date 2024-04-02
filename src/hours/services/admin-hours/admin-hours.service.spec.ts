import { Test, TestingModule } from '@nestjs/testing';
import { AdminHoursService } from './admin-hours.service';

describe('AdminHoursService', () => {
  let service: AdminHoursService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AdminHoursService],
    }).compile();

    service = module.get<AdminHoursService>(AdminHoursService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
