import { Test, TestingModule } from '@nestjs/testing';
import { ClientsServicesController } from './clients-services.controller';

describe('ClientsServicesController', () => {
  let controller: ClientsServicesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ClientsServicesController],
    }).compile();

    controller = module.get<ClientsServicesController>(ClientsServicesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
