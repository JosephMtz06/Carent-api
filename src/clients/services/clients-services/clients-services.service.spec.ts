import { Test, TestingModule } from '@nestjs/testing';
import { ClientsServicesService } from './clients-services.service';

describe('ClientsServicesService', () => {
  let service: ClientsServicesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ClientsServicesService],
    }).compile();

    service = module.get<ClientsServicesService>(ClientsServicesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
