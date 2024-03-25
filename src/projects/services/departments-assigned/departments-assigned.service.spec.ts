import { Test, TestingModule } from '@nestjs/testing';
import { DepartmentsAssignedService } from './departments-assigned.service';

describe('DepartmentsAssignedService', () => {
  let service: DepartmentsAssignedService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DepartmentsAssignedService],
    }).compile();

    service = module.get<DepartmentsAssignedService>(DepartmentsAssignedService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
