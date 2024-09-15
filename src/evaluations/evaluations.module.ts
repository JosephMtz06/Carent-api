import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EvaluationsPeriods } from './entities/database/info/evaluations-periods.entity';
import { ControlModule } from 'src/config/control.module';
import { UsersModule } from 'src/users/users.module';
import { Evaluations } from './entities/database/evaluations.entity';
import { EvaluationsDetailsUser } from './entities/database/info/detail-user.entity';
import { EvaluationsPromotions } from './entities/database/info/promotions.entity';
import { EvaluationsQuestions } from './entities/database/questions/evaluations-questions.entity';
import { EvaluationsSectors } from './entities/database/questions/evaluations-sectors.entity';
import { EvaluationsSectorsQuestions } from './entities/database/questions/questions-sectors.entity';

@Module({
    imports: [
        TypeOrmModule.forFeature([
            EvaluationsPeriods,
            EvaluationsDetailsUser,
            Evaluations,
            EvaluationsPromotions,
            EvaluationsQuestions,
            EvaluationsSectors,
            EvaluationsSectorsQuestions
        ]),
        ControlModule,
        UsersModule
    ]
})
export class EvaluationsModule { }
