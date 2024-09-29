import { MigrationInterface, QueryRunner } from "typeorm";

export class RegisterHourPrecision1727577591831 implements MigrationInterface {
    name = 'RegisterHourPrecision1727577591831'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`load_project_hours\` CHANGE \`register_hour\` \`register_hour\` decimal(5,1) NOT NULL COMMENT 'Cantidad de horas registradas a proyecto'`);
        await queryRunner.query(`ALTER TABLE \`load_admin_hours\` CHANGE \`register_hour\` \`register_hour\` decimal(5,1) NOT NULL COMMENT 'Cantidad de horas registradas'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`load_admin_hours\` CHANGE \`register_hour\` \`register_hour\` decimal(3,1) NOT NULL COMMENT 'Cantidad de horas registradas'`);
        await queryRunner.query(`ALTER TABLE \`load_project_hours\` CHANGE \`register_hour\` \`register_hour\` decimal(3,1) NOT NULL COMMENT 'Cantidad de horas registradas a proyecto'`);
    }

}
