import { Test, TestingModule } from '@nestjs/testing';
import { StatusLoadController } from './status-load.controller';

describe('StatusLoadController', () => {
  let controller: StatusLoadController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [StatusLoadController],
    }).compile();

    controller = module.get<StatusLoadController>(StatusLoadController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
