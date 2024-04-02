import { Test, TestingModule } from '@nestjs/testing';
import { ConceptAdminHoursService } from './concept-admin-hours.service';

describe('ConceptAdminHoursService', () => {
  let service: ConceptAdminHoursService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ConceptAdminHoursService],
    }).compile();

    service = module.get<ConceptAdminHoursService>(ConceptAdminHoursService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
