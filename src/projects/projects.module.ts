import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProjectsCurrencies } from './entities/database/info-projects/currencies.entity';
import { ProjectsCompanies } from './entities/database/info-projects/companies.entity';
import { Projects } from './entities/database/projects.entity';
import { ProjectsDepartmentsAssigned } from './entities/database/assigned/departments-assigned.entity';
import { ProjectsUsersAssigned } from './entities/database/assigned/users-assigned.entity';
import { ProjectsAdditionalHours } from './entities/database/additionals/adds-hours.entity';
import { ProjectsAdditionalValues } from './entities/database/additionals/adds-value.entity';
import { ProjectsClosure } from './entities/database/additionals/project-closure.entity';
import { ControlModule } from 'src/config/control.module';
import { UsersModule } from 'src/users/users.module';
import { ProjectsService } from './services/projects.service';
import { ClientsModule } from 'src/clients/clients.module';
import { CurrenciesService } from './services/currencies/currencies.service';
import { CompaniesService } from './services/companies/companies.service';
import { DepartmentsAssignedService } from './services/departments-assigned/departments-assigned.service';
import { UsersAssignedService } from './services/users-assigned/users-assigned.service';
import { AdditionalValueService } from './services/additional-value/additional-value.service';
import { AdditionalHoursService } from './services/additional-hours/additional-hours.service';
import { ClosureProjectsService } from './services/closure-projects/closure-projects.service';
import { ProjectsController } from './controllers/projects.controller';
import { ProjectsAssignedController } from './controllers/projects-assigned/projects-assigned.controller';
import { AdditionalController } from './controllers/projects-additional/additional.controller';
import { ClosureController } from './controllers/projects-closure/closure.controller';
import { CompaniesController } from './controllers/companies/companies.controller';
import { CurrenciesController } from './controllers/currencies/currencies.controller';
import { ProjectsIntervalEvaluations } from './entities/database/project-evaluation/project-evaluation.entity';
import { IntervalEvalService } from './services/interval-eval/interval-eval.service';
import { IntervalEvalController } from './controllers/interval-eval/interval-eval.controller';

@Module({
    imports: [
        TypeOrmModule.forFeature([
            ProjectsCurrencies,
            ProjectsCompanies,
            Projects,
            ProjectsDepartmentsAssigned,
            ProjectsUsersAssigned,
            ProjectsAdditionalHours,
            ProjectsAdditionalValues,
            ProjectsClosure,
            ProjectsIntervalEvaluations
        ]),
        ControlModule,
        UsersModule,
        ClientsModule
    ],
    providers: [ProjectsService, CurrenciesService, CompaniesService, DepartmentsAssignedService, UsersAssignedService, AdditionalValueService, AdditionalHoursService, ClosureProjectsService, IntervalEvalService],
    controllers: [ProjectsController, ProjectsAssignedController, AdditionalController, ClosureController, CompaniesController, CurrenciesController, IntervalEvalController],
    exports: [ProjectsService, UsersAssignedService]
})
export class ProjectsModule { }
