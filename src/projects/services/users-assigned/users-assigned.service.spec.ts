import { Test, TestingModule } from '@nestjs/testing';
import { UsersAssignedService } from './users-assigned.service';

describe('UsersAssignedService', () => {
  let service: UsersAssignedService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UsersAssignedService],
    }).compile();

    service = module.get<UsersAssignedService>(UsersAssignedService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
