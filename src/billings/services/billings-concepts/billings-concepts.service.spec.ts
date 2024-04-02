import { Test, TestingModule } from '@nestjs/testing';
import { BillingsConceptsService } from './billings-concepts.service';

describe('BillingsConceptsService', () => {
  let service: BillingsConceptsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [BillingsConceptsService],
    }).compile();

    service = module.get<BillingsConceptsService>(BillingsConceptsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
