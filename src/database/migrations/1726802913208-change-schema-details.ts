import { MigrationInterface, QueryRunner } from "typeorm";

export class ChangeSchemaDetails1726802913208 implements MigrationInterface {
    name = 'ChangeSchemaDetails1726802913208'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`evaluations_details_user\` DROP COLUMN \`detail_section_4\``);
        await queryRunner.query(`ALTER TABLE \`evaluations_details_user\` DROP COLUMN \`detail_section_5\``);
        await queryRunner.query(`ALTER TABLE \`evaluations_details_user\` DROP COLUMN \`detail_section_6\``);
        await queryRunner.query(`ALTER TABLE \`evaluations_details_user\` CHANGE \`detail_section_1\` \`detail_section_1\` longtext NOT NULL COMMENT 'Respuestas de puntaje'`);
        await queryRunner.query(`ALTER TABLE \`evaluations_details_user\` CHANGE \`detail_section_2\` \`detail_section_2\` longtext NOT NULL COMMENT 'Respuestas de aspecto general'`);
        await queryRunner.query(`ALTER TABLE \`evaluations_details_user\` CHANGE \`detail_section_3\` \`detail_section_3\` longtext NOT NULL COMMENT 'Comentarios del evaluador'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`evaluations_details_user\` CHANGE \`detail_section_3\` \`detail_section_3\` longtext NOT NULL COMMENT 'Respuestas de responsabilidad'`);
        await queryRunner.query(`ALTER TABLE \`evaluations_details_user\` CHANGE \`detail_section_2\` \`detail_section_2\` longtext NOT NULL COMMENT 'Respuestas de conocimiento'`);
        await queryRunner.query(`ALTER TABLE \`evaluations_details_user\` CHANGE \`detail_section_1\` \`detail_section_1\` longtext NOT NULL COMMENT 'Respuestas de habilidad analitica'`);
        await queryRunner.query(`ALTER TABLE \`evaluations_details_user\` ADD \`detail_section_6\` longtext NOT NULL COMMENT 'Comentarios del evaluador'`);
        await queryRunner.query(`ALTER TABLE \`evaluations_details_user\` ADD \`detail_section_5\` longtext NOT NULL COMMENT 'Aspectos Generales'`);
        await queryRunner.query(`ALTER TABLE \`evaluations_details_user\` ADD \`detail_section_4\` longtext NOT NULL COMMENT 'Respuestas de personalidad'`);
    }

}
