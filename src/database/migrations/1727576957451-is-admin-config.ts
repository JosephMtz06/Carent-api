import { MigrationInterface, QueryRunner } from "typeorm";

export class IsAdminConfig1727576957451 implements MigrationInterface {
    name = 'IsAdminConfig1727576957451'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`is_admin\` \`is_admin\` tinyint NULL COMMENT 'Define si el usuario en cuestión es Admin' DEFAULT '0'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`is_admin\` \`is_admin\` tinyint NOT NULL COMMENT 'Define si el usuario en cuestión es Admin' DEFAULT '0'`);
    }

}
