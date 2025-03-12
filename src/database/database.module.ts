import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import * as dotenv from 'dotenv'
import { Billings } from 'src/billings/entities/database/billings.entity';
import { BillingsConcepts, BillingsConceptsType } from 'src/billings/entities/database/concepts/concepts.entity';
import { BillingsIslr } from 'src/billings/entities/database/taxes/islr.entity';
import { BillingsRetentionIva } from 'src/billings/entities/database/taxes/iva-retention.entity';
import { BillingsIva } from 'src/billings/entities/database/taxes/iva.entity';
import { LogsActions } from 'src/carent-logs/entities/database/actions/actions.entity';
import { LogsErrors } from 'src/carent-logs/entities/database/errors/errors.entity';
import { Logs } from 'src/carent-logs/entities/database/logs.entity';
import { Clients } from 'src/clients/entities/database/clients.entity';
import { ClientsCountries } from 'src/clients/entities/database/info-clients/countres.entity';
import { ClientsSectors } from 'src/clients/entities/database/info-clients/sectors.entity';
import { ClientsServices } from 'src/clients/entities/database/info-clients/services.entity';
import { Config } from 'src/config/entities/config.entity';
import { ControlEncrypts } from 'src/config/entities/encrypt.entity';
import { ControlNivelsPosition } from 'src/config/entities/nivel-position.entity';
import { ControlReportsType } from 'src/config/entities/reports-type.entity';
import { ControlStatus } from 'src/config/entities/status.entity';
import { Evaluations } from 'src/evaluations/entities/database/evaluations.entity';
import { EvaluationsDetailsUser } from 'src/evaluations/entities/database/info/detail-user.entity';
import { EvaluationsPeriods } from 'src/evaluations/entities/database/info/evaluations-periods.entity';
import { EvaluationsProjects } from 'src/evaluations/entities/database/info/evaluations-projects.entity';
import { EvaluationsPromotions } from 'src/evaluations/entities/database/info/promotions.entity';
import { EvaluationsQuestions } from 'src/evaluations/entities/database/questions/evaluations-questions.entity';
import { EvaluationsSectors } from 'src/evaluations/entities/database/questions/evaluations-sectors.entity';
import { EvaluationsSectorsQuestions } from 'src/evaluations/entities/database/questions/questions-sectors.entity';
import { LoadAdminHours } from 'src/hours/entities/database/admin-hours/admin-hours.entity';
import { LoadAdminConcept } from 'src/hours/entities/database/admin-hours/concepts-admin.entity';
import { LoadProjectHours } from 'src/hours/entities/database/projects-hours/project-hours.entity';
import { LoadStatus } from 'src/hours/entities/database/status-load.entity';
import { ProjectsAdditionalHours } from 'src/projects/entities/database/additionals/adds-hours.entity';
import { ProjectsAdditionalValues } from 'src/projects/entities/database/additionals/adds-value.entity';
import { ProjectsClosure } from 'src/projects/entities/database/additionals/project-closure.entity';
import { ProjectsDepartmentsAssigned } from 'src/projects/entities/database/assigned/departments-assigned.entity';
import { ProjectsUsersAssigned } from 'src/projects/entities/database/assigned/users-assigned.entity';
import { ProjectsCompanies } from 'src/projects/entities/database/info-projects/companies.entity';
import { ProjectsCurrencies } from 'src/projects/entities/database/info-projects/currencies.entity';
import { ProjectsIntervalEvaluations } from 'src/projects/entities/database/project-evaluation/project-evaluation.entity';
import { Projects } from 'src/projects/entities/database/projects.entity';
import { UsersHierarchyDepartments } from 'src/users/entities/database/hierarchies/departments-hierarchy.entity';
import { UsersHierarchyPositions, UsersPositionType } from 'src/users/entities/database/hierarchies/position-hierarchy.entity';
import { UsersAddressMunicipalities, UsersAddressParishes, UsersAddressStates } from 'src/users/entities/database/info-users/address.entity';
import { UsersContact } from 'src/users/entities/database/info-users/contact.entity';
import { UsersIdentity, UsersIdentityType } from 'src/users/entities/database/info-users/identity.entity';
import { Users } from 'src/users/entities/database/users.entity';

dotenv.config()

@Global()
@Module({
    imports: [
        TypeOrmModule.forRootAsync({
            useFactory: () => ({
                type: 'mysql',
                username: process.env['DATABASE_USERNAME'],
                host: process.env['DATABASE_HOST'],
                password: process.env['DATABASE_PASSWORD'],
                port: parseInt(process.env['DATABASE_PORT']),
                database: process.env['DATABASE_NAME'],
                entities: [
                    Config,
                    ControlEncrypts,
                    ControlStatus,
                    ControlNivelsPosition,
                    UsersContact,
                    UsersIdentityType,
                    UsersIdentity,
                    Users,
                    UsersPositionType,
                    UsersHierarchyDepartments,
                    UsersHierarchyPositions,
                    UsersAddressMunicipalities,
                    UsersAddressParishes,
                    UsersAddressStates,
                    ClientsCountries,
                    ClientsSectors,
                    ClientsServices,
                    Clients,
                    ProjectsCurrencies,
                    ProjectsCompanies,
                    Projects,
                    ProjectsDepartmentsAssigned,
                    ProjectsUsersAssigned,
                    ProjectsAdditionalHours,
                    ProjectsAdditionalValues,
                    ProjectsClosure,
                    ProjectsIntervalEvaluations,
                    BillingsConceptsType,
                    BillingsConcepts,
                    BillingsIva,
                    BillingsIslr,
                    BillingsRetentionIva,
                    Billings,
                    LoadStatus,
                    LoadAdminConcept,
                    LoadAdminHours,
                    LoadProjectHours,
                    ControlReportsType,
                    LogsErrors,
                    LogsActions,
                    Logs,
                    EvaluationsPeriods,
                    EvaluationsDetailsUser,
                    Evaluations,
                    EvaluationsPromotions,
                    EvaluationsQuestions,
                    EvaluationsSectors,
                    EvaluationsSectorsQuestions,
                    EvaluationsProjects
                ]
            })
        })
    ],
    exports: [TypeOrmModule]
})
export class DatabaseModule { }
