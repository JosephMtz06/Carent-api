import { MigrationInterface, QueryRunner } from "typeorm";

export class ConfigInit1709580951371 implements MigrationInterface {
    name = 'ConfigInit1709580951371'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`control_encrypts\` (\`encrypt_id\` int NOT NULL AUTO_INCREMENT, \`encrypt_key\` varchar(255) NOT NULL, \`encrypt_iv\` varchar(255) NOT NULL, PRIMARY KEY (\`encrypt_id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`config\` (\`config_id\` int NOT NULL AUTO_INCREMENT, \`config_description\` text NOT NULL, \`config_value\` blob NOT NULL, UNIQUE INDEX \`IDX_bd02d8c2dc2ee6d5bc589bc93f\` (\`config_description\`), PRIMARY KEY (\`config_id\`)) ENGINE=InnoDB`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX \`IDX_bd02d8c2dc2ee6d5bc589bc93f\` ON \`config\``);
        await queryRunner.query(`DROP TABLE \`config\``);
        await queryRunner.query(`DROP TABLE \`control_encrypts\``);
    }

}
