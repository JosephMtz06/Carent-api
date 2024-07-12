import { Test, TestingModule } from '@nestjs/testing';
import { NivelsPositionController } from './nivels-position.controller';

describe('NivelsPositionController', () => {
  let controller: NivelsPositionController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NivelsPositionController],
    }).compile();

    controller = module.get<NivelsPositionController>(NivelsPositionController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
