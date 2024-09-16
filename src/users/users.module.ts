import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
//Local imports
import { Users } from './entities/database/users.entity';
import { UsersIdentity, UsersIdentityType } from './entities/database/info-users/identity.entity';
import { UsersAddressMunicipalities, UsersAddressParishes, UsersAddressStates } from './entities/database/info-users/address.entity';
import { UsersHierarchyDepartments } from './entities/database/hierarchies/departments-hierarchy.entity';
import { UsersHierarchyPositions, UsersPositionType } from './entities/database/hierarchies/position-hierarchy.entity';
import { ControlModule } from 'src/config/control.module';
import { UsersService } from './services/users.service';
import { DepartmentsService } from './services/departments/departments.service';
import { PositionsService } from './services/positions/positions.service';
import { AddressService } from './services/address/address.service';
import { PositionsTypeService } from './services/positions-type/positions-type.service';
import { UsersController } from './controllers/users.controller';
import { IdentityTypeService } from './services/identity-type/identity-type.service';
import { UsersContact } from './entities/database/info-users/contact.entity';
import { UserPositionsController } from './controllers/positions/userPositions.controller';
import { IdentityTypeController } from './controllers/identity-type/identity-type.controller';
import { DepartmentsController } from './controllers/departments/departments.controller';
import { AddressController } from './controllers/address/address.controller';

@Module({
    imports: [
        TypeOrmModule.forFeature([
            Users,
            UsersContact,
            UsersIdentity,
            UsersIdentityType,
            UsersPositionType,
            UsersAddressStates,
            UsersAddressMunicipalities,
            UsersAddressParishes,
            UsersHierarchyDepartments,
            UsersHierarchyPositions,
        ]),
        ControlModule
    ],
    providers: [UsersService, DepartmentsService, PositionsService, AddressService, PositionsTypeService, IdentityTypeService],
    controllers: [UsersController, UserPositionsController, IdentityTypeController, DepartmentsController, AddressController],
    exports: [UsersService, DepartmentsService, PositionsService]
})
export class UsersModule { }
