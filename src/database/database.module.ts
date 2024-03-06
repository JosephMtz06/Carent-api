import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import * as dotenv from 'dotenv'
import { Config } from 'src/config/entities/config.entity';
import { ControlEncrypts } from 'src/config/entities/encrypt.entity';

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
                entities: [Config, ControlEncrypts]
            })
        })
    ],
    exports: [TypeOrmModule]
})
export class DatabaseModule { }
