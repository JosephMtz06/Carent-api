import { Test, TestingModule } from '@nestjs/testing';
import { BillingsIvaRetentionService } from './billings-iva-retention.service';

describe('BillingsIvaRetentionService', () => {
  let service: BillingsIvaRetentionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [BillingsIvaRetentionService],
    }).compile();

    service = module.get<BillingsIvaRetentionService>(BillingsIvaRetentionService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
