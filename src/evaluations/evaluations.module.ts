import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EvaluationsPeriods } from './entities/database/info/evaluations-periods.entity';
import { ControlModule } from 'src/config/control.module';
import { UsersModule } from '../users/users.module';
import { Evaluations } from './entities/database/evaluations.entity';
import { EvaluationsDetailsUser } from './entities/database/info/detail-user.entity';
import { EvaluationsPromotions } from './entities/database/info/promotions.entity';
import { EvaluationsQuestions } from './entities/database/questions/evaluations-questions.entity';
import { EvaluationsSectors } from './entities/database/questions/evaluations-sectors.entity';
import { EvaluationsSectorsQuestions } from './entities/database/questions/questions-sectors.entity';
import { EvaluationsPeriodsService } from './services/evaluations-periods/evaluations-periods.service';
import { EvaluationsPeriodsController } from './controllers/evaluations-periods/evaluations-periods.controller';
import { EvaluationsService } from './services/evaluations.service';
import { EvaluationsPromotionsService } from './services/evaluations-promotions/evaluations-promotions.service';
import { EvaluationsQuestionsSectorsService } from './services/evaluations-questions-sectors/evaluations-questions-sectors.service';
import { EvaluationsController } from './controllers/evaluations.controller';
import { EvaluationsQuestionsSectorsController } from './controllers/evaluations-questions-sectors/evaluations-questions-sectors.controller';
import { EvaluationsPromotionsController } from './controllers/evaluations-promotions/evaluations-promotions.controller';
import { ProjectsModule } from '../projects/projects.module';
import { EvaluationsProjects } from './entities/database/info/evaluations-projects.entity';
import { EvaluationsProjectsService } from './services/evaluations-projects/evaluations-projects.service';
import { EvaluationsProjectsController } from './controllers/evaluations-projects/evaluations-projects.controller';

@Module({
    imports: [
        TypeOrmModule.forFeature([
            EvaluationsPeriods,
            EvaluationsDetailsUser,
            Evaluations,
            EvaluationsPromotions,
            EvaluationsQuestions,
            EvaluationsSectors,
            EvaluationsSectorsQuestions,
            EvaluationsProjects
        ]),
        ControlModule,
        UsersModule,
        ProjectsModule
    ],
    providers: [EvaluationsPeriodsService, EvaluationsService, EvaluationsPromotionsService, EvaluationsQuestionsSectorsService, EvaluationsProjectsService],
    controllers: [EvaluationsPeriodsController, EvaluationsController, EvaluationsQuestionsSectorsController, EvaluationsPromotionsController, EvaluationsProjectsController],
    exports: [EvaluationsProjectsService, EvaluationsService]
})
export class EvaluationsModule { }
