import { Test, TestingModule } from '@nestjs/testing';
import { BillingsConceptsTypeService } from './billings-concepts-type.service';

describe('BillingsConceptsTypeService', () => {
  let service: BillingsConceptsTypeService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [BillingsConceptsTypeService],
    }).compile();

    service = module.get<BillingsConceptsTypeService>(BillingsConceptsTypeService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
