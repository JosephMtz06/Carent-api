import { Test, TestingModule } from '@nestjs/testing';
import { BillingsIslrService } from './billings-islr.service';

describe('BillingsIslrService', () => {
  let service: BillingsIslrService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [BillingsIslrService],
    }).compile();

    service = module.get<BillingsIslrService>(BillingsIslrService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
