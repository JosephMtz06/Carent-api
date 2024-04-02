import { Test, TestingModule } from '@nestjs/testing';
import { BillingsIvaService } from './billings-iva.service';

describe('BillingsIvaService', () => {
  let service: BillingsIvaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [BillingsIvaService],
    }).compile();

    service = module.get<BillingsIvaService>(BillingsIvaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
