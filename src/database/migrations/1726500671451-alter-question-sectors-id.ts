import { MigrationInterface, QueryRunner } from "typeorm";

export class AlterQuestionSectorsId1726500671451 implements MigrationInterface {
    name = 'AlterQuestionSectorsId1726500671451'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`evaluations_sectors_questions\` CHANGE \`department_id\` \`department_id\` int NULL COMMENT 'Identificador unico del departamento'`);
        await queryRunner.query(`ALTER TABLE \`evaluations_sectors_questions\` CHANGE \`question_id\` \`question_id\` int NULL COMMENT 'Identificador unico de la pregunta'`);
        await queryRunner.query(`ALTER TABLE \`evaluations_sectors_questions\` CHANGE \`evaluation_sector_id\` \`evaluation_sector_id\` int NULL COMMENT 'Identificador unico del sector'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`evaluations_sectors_questions\` CHANGE \`evaluation_sector_id\` \`evaluation_sector_id\` int NULL COMMENT 'Identificador unico del sector' DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`evaluations_sectors_questions\` CHANGE \`question_id\` \`question_id\` int NULL COMMENT 'Identificador unico de la pregunta' DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`evaluations_sectors_questions\` CHANGE \`department_id\` \`department_id\` int NULL COMMENT 'Identificador unico del departamento' DEFAULT 'NULL'`);
    }

}
