import { Module } from '@nestjs/common';
import { AuthService } from './services/auth.service';
import { PassportModule } from '@nestjs/passport';
import { CarentStrategy } from './strategies/carent.strategy';
import { AuthController } from './controllers/auth.controller';
import { UsersModule } from 'src/users/users.module';
import { ControlModule } from 'src/config/control.module';

@Module({
  providers: [AuthService, CarentStrategy],
  imports: [UsersModule, ControlModule, PassportModule],
  controllers: [AuthController]
})
export class AuthModule { }
