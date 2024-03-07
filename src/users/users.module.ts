import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
//Local imports
import { Users, UsersContact } from './entities/database/users.entity';
import { UsersIdentity, UsersIdentityType } from './entities/database/info-users/identity.entity';
import { UsersAddressMunicipalities, UsersAddressParishes, UsersAddressStates } from './entities/database/info-users/address.entity';
import { UsersHierarchyDepartments } from './entities/database/hierarchies/departments-hierarchy.entity';
import { UsersHierarchyPositions } from './entities/database/hierarchies/position-hierarchy.entity';
import { ControlModule } from 'src/config/control.module';
import { UsersService } from './services/users.service';
import { StatusService } from 'src/config/services/status/status.service';
import { NivelsPositionService } from 'src/config/services/nivels-position/nivels-position.service';
import { DepartmentsService } from './services/departments/departments.service';
import { PositionsService } from './services/positions/positions.service';
import { AddressService } from './services/address/address.service';

@Module({
    imports: [
        TypeOrmModule.forFeature([
            Users,
            UsersContact,
            UsersIdentity,
            UsersIdentityType,
            UsersAddressStates,
            UsersAddressMunicipalities,
            UsersAddressParishes,
            UsersHierarchyDepartments,
            UsersHierarchyPositions,
        ]),
        ControlModule,
        StatusService,
        NivelsPositionService
    ],
    providers: [UsersService, DepartmentsService, PositionsService, AddressService]
})
export class UsersModule { }
