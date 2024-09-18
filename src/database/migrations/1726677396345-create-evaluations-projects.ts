import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateEvaluationsProjects1726677396345 implements MigrationInterface {
    name = 'CreateEvaluationsProjects1726677396345'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`evaluations_projects\` (\`evaluation_project_id\` int NOT NULL AUTO_INCREMENT COMMENT 'Identificador unico de la relacion', \`evaluation_id\` int NULL COMMENT 'Identificador inicial de la evaluacion', \`project_id\` int NULL COMMENT 'Identificador unico del proyecto', PRIMARY KEY (\`evaluation_project_id\`)) ENGINE=InnoDB COMMENT="Tabla que almacena las evaluaciones por proyecto"`);
        await queryRunner.query(`ALTER TABLE \`evaluations_projects\` ADD CONSTRAINT \`FK_evalproj_evaluation_id\` FOREIGN KEY (\`evaluation_id\`) REFERENCES \`evaluations\`(\`evaluation_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`evaluations_projects\` ADD CONSTRAINT \`FK_evalproj_project_id\` FOREIGN KEY (\`project_id\`) REFERENCES \`projects\`(\`project_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`evaluations_projects\` DROP FOREIGN KEY \`FK_evalproj_project_id\``);
        await queryRunner.query(`ALTER TABLE \`evaluations_projects\` DROP FOREIGN KEY \`FK_evalproj_evaluation_id\``);
        await queryRunner.query(`DROP TABLE \`evaluations_projects\``);
    }

}
