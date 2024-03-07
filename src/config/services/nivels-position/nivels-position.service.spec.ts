import { Test, TestingModule } from '@nestjs/testing';
import { NivelsPositionService } from './nivels-position.service';

describe('NivelsPositionService', () => {
  let service: NivelsPositionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [NivelsPositionService],
    }).compile();

    service = module.get<NivelsPositionService>(NivelsPositionService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
