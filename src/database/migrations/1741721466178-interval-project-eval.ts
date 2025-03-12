import { MigrationInterface, QueryRunner } from "typeorm";

export class IntervalProjectEval1741721466178 implements MigrationInterface {
    name = 'IntervalProjectEval1741721466178'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`projects_interval_evaluations\` (\`project_inter_id\` int NOT NULL AUTO_INCREMENT COMMENT 'Identificador unico de la tabla de comparacion', \`interval_date\` date NULL COMMENT 'Fecha maximo de evaluacion', \`project_id\` int NULL COMMENT 'Identificador unico del proyecto', PRIMARY KEY (\`project_inter_id\`)) ENGINE=InnoDB COMMENT="Tabla terciaria para definir el periodo de evaluacion de un proyecto cerrado"`);
        await queryRunner.query(`ALTER TABLE \`projects_interval_evaluations\` ADD CONSTRAINT \`FK_project_interval_eval\` FOREIGN KEY (\`project_id\`) REFERENCES \`projects\`(\`project_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`projects_interval_evaluations\` DROP FOREIGN KEY \`FK_project_interval_eval\``);
        await queryRunner.query(`DROP TABLE \`projects_interval_evaluations\``);
    }

}
