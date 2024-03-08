import { Test, TestingModule } from '@nestjs/testing';
import { PositionsTypeService } from './positions-type.service';

describe('PositionsTypeService', () => {
  let service: PositionsTypeService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PositionsTypeService],
    }).compile();

    service = module.get<PositionsTypeService>(PositionsTypeService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
