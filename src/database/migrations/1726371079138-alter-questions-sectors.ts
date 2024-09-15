import { MigrationInterface, QueryRunner } from "typeorm";

export class AlterQuestionsSectors1726371079138 implements MigrationInterface {
    name = 'AlterQuestionsSectors1726371079138'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`evaluations_sectors_questions\` DROP FOREIGN KEY \`FK_sectors_rel_id\``);
        await queryRunner.query(`ALTER TABLE \`evaluations_sectors_questions\` ADD \`evaluation_sector_id\` int NULL COMMENT 'Identificador unico del sector'`);
        await queryRunner.query(`ALTER TABLE \`evaluations_sectors_questions\` ADD CONSTRAINT \`FK_sectors_relation_id\` FOREIGN KEY (\`evaluation_sector_id\`) REFERENCES \`evaluations_sectors\`(\`evaluation_sector_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`evaluations_sectors_questions\` DROP FOREIGN KEY \`FK_sectors_relation_id\``);
        await queryRunner.query(`ALTER TABLE \`evaluations_sectors_questions\` DROP COLUMN \`evaluation_sector_id\``);
        await queryRunner.query(`ALTER TABLE \`evaluations_sectors_questions\` ADD CONSTRAINT \`FK_sectors_rel_id\` FOREIGN KEY (\`question_id\`) REFERENCES \`evaluations_sectors\`(\`evaluation_sector_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
