import { DataSource } from "typeorm";
import * as dotenv from 'dotenv'

dotenv.config()

export default new DataSource({
    type: 'mysql',
    username: process.env['DATABASE_USERNAME'],
    host: process.env['DATABASE_HOST'],
    password: process.env['DATABASE_PASSWORD'],
    port: parseInt(process.env['DATABASE_PORT']),
    database: process.env['DATABASE_NAME'],
    entities: [process.env['TYPEORM_ENTITIES']],
    migrations: [process.env['TYPEORM_MIGRATIONS']]
})