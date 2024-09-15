import { Module } from '@nestjs/common';

//Local Import
import { DatabaseModule } from './database/database.module';
import { ControlModule } from './config/control.module';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ClientsModule } from './clients/clients.module';
import { ProjectsModule } from './projects/projects.module';
import { BillingsModule } from './billings/billings.module';
import { HoursModule } from './hours/hours.module';
import { CarentLogsModule } from './carent-logs/carent-logs.module';
import { EvaluationsModule } from './evaluations/evaluations.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: '.env',
      isGlobal: true
    }),
    DatabaseModule,
    ControlModule,
    AuthModule,
    UsersModule,
    ClientsModule,
    ProjectsModule,
    BillingsModule,
    HoursModule,
    CarentLogsModule,
    EvaluationsModule],
  controllers: [],
  providers: [],
})
export class ApiModule { }
