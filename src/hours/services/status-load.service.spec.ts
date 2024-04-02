import { Test, TestingModule } from '@nestjs/testing';
import { StatusLoadService } from './status-load.service';

describe('StatusLoadService', () => {
  let service: StatusLoadService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [StatusLoadService],
    }).compile();

    service = module.get<StatusLoadService>(StatusLoadService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
