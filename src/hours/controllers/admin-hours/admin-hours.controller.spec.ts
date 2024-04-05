import { Test, TestingModule } from '@nestjs/testing';
import { AdminHoursController } from './admin-hours.controller';

describe('AdminHoursController', () => {
  let controller: AdminHoursController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AdminHoursController],
    }).compile();

    controller = module.get<AdminHoursController>(AdminHoursController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
