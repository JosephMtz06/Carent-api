import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Clients } from './entities/database/clients.entity';
import { ClientsCountries } from './entities/database/info-clients/countres.entity';
import { ClientsSectors } from './entities/database/info-clients/sectors.entity';
import { ClientsServices } from './entities/database/info-clients/services.entity';
import { ControlModule } from 'src/config/control.module';
import { ClientsService } from './services/clients.service';
import { CountriesService } from './services/countries/countries.service';
import { SectorsService } from './services/sectors/sectors.service';
import { ClientsServicesService } from './services/clients-services/clients-services.service';
import { UsersModule } from 'src/users/users.module';
import { ClientsController } from './controllers/clients.controller';
import { ClientsServicesController } from './controllers/clients-services/clients-services.controller';
import { CountriesController } from './controllers/countries/countries.controller';
import { SectorsController } from './controllers/sectors/sectors.controller';

@Module({
    imports: [
        TypeOrmModule.forFeature([
            ClientsCountries,
            ClientsSectors,
            ClientsServices,
            Clients
        ]),
        ControlModule,
        UsersModule
    ],
    providers: [ClientsService, CountriesService, SectorsService, ClientsServicesService],
    controllers: [ClientsController, ClientsServicesController, CountriesController, SectorsController],
    exports: [ClientsService]
})
export class ClientsModule { }
