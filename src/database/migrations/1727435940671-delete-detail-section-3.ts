import { MigrationInterface, QueryRunner } from "typeorm";

export class DeleteDetailSection31727435940671 implements MigrationInterface {
    name = 'DeleteDetailSection31727435940671'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`evaluations_details_user\` DROP COLUMN \`detail_section_3\``);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`evaluations_details_user\` ADD \`detail_section_3\` longtext NOT NULL COMMENT 'Comentarios del evaluador'`);
    }

}
