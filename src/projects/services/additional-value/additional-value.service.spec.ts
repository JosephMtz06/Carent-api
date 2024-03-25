import { Test, TestingModule } from '@nestjs/testing';
import { AdditionalValueService } from './additional-value.service';

describe('AdditionalValueService', () => {
  let service: AdditionalValueService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AdditionalValueService],
    }).compile();

    service = module.get<AdditionalValueService>(AdditionalValueService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
