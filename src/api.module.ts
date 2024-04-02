import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';

//Local Import
import { DatabaseModule } from './database/database.module';
import { ControlModule } from './config/control.module';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { ApiKeyGuard } from './auth/guards/api-key/api-key.guard';
import { UsersModule } from './users/users.module';
import { ClientsModule } from './clients/clients.module';
import { ProjectsModule } from './projects/projects.module';
import { BillingsModule } from './billings/billings.module';
import { HoursModule } from './hours/hours.module';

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
    HoursModule],
  controllers: [],
  providers: [],
})
export class ApiModule { }
