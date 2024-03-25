import { Test, TestingModule } from '@nestjs/testing';
import { ProjectsAssignedController } from './projects-assigned.controller';

describe('ProjectsAssignedController', () => {
  let controller: ProjectsAssignedController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProjectsAssignedController],
    }).compile();

    controller = module.get<ProjectsAssignedController>(ProjectsAssignedController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
