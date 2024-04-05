import { Test, TestingModule } from '@nestjs/testing';
import { ProjectHoursController } from './project-hours.controller';

describe('ProjectHoursController', () => {
  let controller: ProjectHoursController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProjectHoursController],
    }).compile();

    controller = module.get<ProjectHoursController>(ProjectHoursController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
