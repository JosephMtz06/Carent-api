import { Config } from "src/config/entities/config.entity";

export default interface IShowConfigTable extends Omit<Config, 'config_value'> {
    config_value: string
}

export interface ICreateConfig extends Omit<IShowConfigTable, 'config_id'> { }