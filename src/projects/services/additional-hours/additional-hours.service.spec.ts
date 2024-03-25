import { Test, TestingModule } from '@nestjs/testing';
import { AdditionalHoursService } from './additional-hours.service';

describe('AdditionalHoursService', () => {
  let service: AdditionalHoursService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AdditionalHoursService],
    }).compile();

    service = module.get<AdditionalHoursService>(AdditionalHoursService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
