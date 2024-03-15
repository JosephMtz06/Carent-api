import { Test, TestingModule } from '@nestjs/testing';
import { IdentityTypeService } from './identity-type.service';

describe('IdentityTypeService', () => {
  let service: IdentityTypeService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [IdentityTypeService],
    }).compile();

    service = module.get<IdentityTypeService>(IdentityTypeService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
