import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LoadStatus } from './entities/database/status-load.entity';
import { LoadAdminConcept } from './entities/database/admin-hours/concepts-admin.entity';
import { LoadAdminHours } from './entities/database/admin-hours/admin-hours.entity';
import { LoadProjectHours } from './entities/database/projects-hours/project-hours.entity';
import { UsersModule } from 'src/users/users.module';
import { ProjectsModule } from 'src/projects/projects.module';
import { ConceptAdminHoursService } from './services/concept-admin-hours/concept-admin-hours.service';
import { AdminHoursService } from './services/admin-hours/admin-hours.service';
import { ProjectHoursService } from './services/project-hours/project-hours.service';
import { StatusLoadService } from './services/status-load.service';
import { ProjectHoursController } from './controllers/project-hours/project-hours.controller';
import { AdminHoursController } from './controllers/admin-hours/admin-hours.controller';
import { StatusLoadController } from './controllers/status-load.controller';
import { FilterProjectHoursService } from './services/project-hours/filter-project-hours/filter-project-hours.service';
import { FilterAdminHoursService } from './services/admin-hours/filter-admin-hours/filter-admin-hours.service';

@Module({
    imports: [
        TypeOrmModule.forFeature([
            LoadStatus,
            LoadAdminConcept,
            LoadAdminHours,
            LoadProjectHours
        ]),
        UsersModule,
        ProjectsModule
    ],
    providers: [ConceptAdminHoursService, AdminHoursService, ProjectHoursService, StatusLoadService, FilterProjectHoursService, FilterAdminHoursService],
    controllers: [ProjectHoursController, AdminHoursController, StatusLoadController]
})
export class HoursModule { }
