import { Test, TestingModule } from '@nestjs/testing';
import { IdentityTypeController } from './identity-type.controller';

describe('IdentityTypeController', () => {
  let controller: IdentityTypeController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [IdentityTypeController],
    }).compile();

    controller = module.get<IdentityTypeController>(IdentityTypeController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
