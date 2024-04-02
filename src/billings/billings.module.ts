import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BillingsConcepts, BillingsConceptsType } from './entities/database/concepts/concepts.entity';
import { BillingsIva } from './entities/database/taxes/iva.entity';
import { BillingsIslr } from './entities/database/taxes/islr.entity';
import { BillingsRetentionIva } from './entities/database/taxes/iva-retention.entity';
import { Billings } from './entities/database/billings.entity';
import { ControlModule } from 'src/config/control.module';
import { UsersModule } from 'src/users/users.module';
import { ProjectsModule } from 'src/projects/projects.module';
import { BillingsIvaService } from './services/billings-iva/billings-iva.service';
import { BillingsIvaRetentionService } from './services/billings-iva-retention/billings-iva-retention.service';
import { BillingsIslrService } from './services/billings-islr/billings-islr.service';
import { BillingsService } from './services/billings.service';
import { BillingsController } from './controllers/billings.controller';

@Module({
    imports: [
        TypeOrmModule.forFeature([
            BillingsConceptsType,
            BillingsConcepts,
            BillingsIva,
            BillingsIslr,
            BillingsRetentionIva,
            Billings
        ]),
        ControlModule,
        UsersModule,
        ProjectsModule
    ],
    providers: [BillingsConcepts, BillingsConceptsType, BillingsIvaService, BillingsIvaRetentionService, BillingsIslrService, BillingsService],
    controllers: [BillingsController]
})
export class BillingsModule { }
