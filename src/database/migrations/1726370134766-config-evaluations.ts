import { MigrationInterface, QueryRunner } from "typeorm";

export class ConfigEvaluations1726370134766 implements MigrationInterface {
    name = 'ConfigEvaluations1726370134766'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`evaluations_details_user\` (\`evaluation_detail_id\` int NOT NULL AUTO_INCREMENT COMMENT 'Identificador unico de los detalles', \`detail_section_1\` longtext NOT NULL COMMENT 'Respuestas de habilidad analitica', \`detail_section_2\` longtext NOT NULL COMMENT 'Respuestas de conocimiento', \`detail_section_3\` longtext NOT NULL COMMENT 'Respuestas de responsabilidad', \`detail_section_4\` longtext NOT NULL COMMENT 'Respuestas de personalidad', \`detail_section_5\` longtext NOT NULL COMMENT 'Aspectos Generales', \`detail_section_6\` longtext NOT NULL COMMENT 'Comentarios del evaluador', PRIMARY KEY (\`evaluation_detail_id\`)) ENGINE=InnoDB COMMENT="Almacena la informacion del formulario"`);
        await queryRunner.query(`CREATE TABLE \`evaluations\` (\`evaluation_id\` int NOT NULL AUTO_INCREMENT COMMENT 'Identificador inicial de la evaluacion', \`evaluation_date\` date NOT NULL COMMENT 'Fecha donde se evaluo al usuario' DEFAULT CURRENT_DATE, \`evaluation_au_date\` date NOT NULL COMMENT 'Fecha donde se auto-evaluo al usuario' DEFAULT CURRENT_DATE, \`evaluation_detail_id\` int NULL COMMENT 'Identificador unico de los detalles', \`user_evaluated_id\` int NULL COMMENT 'Identificador del usuario', \`user_evaluator_id\` int NULL COMMENT 'Identificador del usuario', PRIMARY KEY (\`evaluation_id\`)) ENGINE=InnoDB COMMENT="Tabla principal de las evaluaciones"`);
        await queryRunner.query(`CREATE TABLE \`evaluations_questions\` (\`question_id\` int NOT NULL AUTO_INCREMENT COMMENT 'Identificador unico de la pregunta', \`question_description\` text NOT NULL COMMENT 'Descripcion de la pregunta', PRIMARY KEY (\`question_id\`)) ENGINE=InnoDB COMMENT="Encarga de almacenar las preguntas de los formularios"`);
        await queryRunner.query(`CREATE TABLE \`evaluations_sectors\` (\`evaluation_sector_id\` int NOT NULL AUTO_INCREMENT COMMENT 'Identificador unico del sector', \`evaluation_sector_description\` text NOT NULL COMMENT 'Sector de evaluacion description', PRIMARY KEY (\`evaluation_sector_id\`)) ENGINE=InnoDB COMMENT="Encarga de almacenar los sectores de los formularios"`);
        await queryRunner.query(`CREATE TABLE \`evaluations_sectors_questions\` (\`sector_question_id\` int NOT NULL AUTO_INCREMENT COMMENT 'Identificador unico de la relacion', \`department_id\` int NULL COMMENT 'Identificador unico del departamento', \`question_id\` int NULL COMMENT 'Identificador unico de la pregunta', PRIMARY KEY (\`sector_question_id\`)) ENGINE=InnoDB COMMENT="Tabla que sincroniza las preguntas, con los sectores y el departamento"`);
        await queryRunner.query(`CREATE TABLE \`evaluations_promotions\` (\`evaluation_promotion_id\` int NOT NULL AUTO_INCREMENT COMMENT 'Identificador unico de la promocion', \`promotion_date\` date NOT NULL COMMENT 'Fecha propuesta' DEFAULT CURRENT_DATE, \`memorandum\` longblob NOT NULL COMMENT 'Memorandun con la promocion', \`evaluation_id\` int NULL COMMENT 'Identificador inicial de la evaluacion', \`position_propouse\` int NULL COMMENT 'Identificador unico de los cargos', \`position_approved\` int NULL COMMENT 'Identificador unico de los cargos', \`promotion_user_id\` int NULL COMMENT 'Identificador del usuario', \`approved_by\` int NULL COMMENT 'Identificador del usuario', PRIMARY KEY (\`evaluation_promotion_id\`)) ENGINE=InnoDB COMMENT="Registra las promociones de usuarios"`);
        await queryRunner.query(`CREATE TABLE \`evaluations_periods\` (\`evaluation_period_id\` int NOT NULL AUTO_INCREMENT COMMENT 'Identificador unico del periodo', \`evaluation_period_name\` text NOT NULL COMMENT 'Nombre del período', \`evaluation_period_date_start\` date NOT NULL COMMENT 'Fecha inicio', \`evaluation_period_date_end\` date NOT NULL COMMENT 'Fecha final del periodo', \`status_id\` int NULL COMMENT 'Identificador de control', PRIMARY KEY (\`evaluation_period_id\`)) ENGINE=InnoDB COMMENT="Gestiona los periodos de las evaluaciones"`);
        await queryRunner.query(`ALTER TABLE \`evaluations\` ADD CONSTRAINT \`FK_details_evaluations\` FOREIGN KEY (\`evaluation_detail_id\`) REFERENCES \`evaluations_details_user\`(\`evaluation_detail_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`evaluations\` ADD CONSTRAINT \`FK_evaluated_user_id\` FOREIGN KEY (\`user_evaluated_id\`) REFERENCES \`users\`(\`user_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`evaluations\` ADD CONSTRAINT \`FK_evaluator_user_id\` FOREIGN KEY (\`user_evaluator_id\`) REFERENCES \`users\`(\`user_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`evaluations_sectors_questions\` ADD CONSTRAINT \`FK_department_questionsec_id\` FOREIGN KEY (\`department_id\`) REFERENCES \`users_hierarchy_departments\`(\`department_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`evaluations_sectors_questions\` ADD CONSTRAINT \`FK_question_rel_id\` FOREIGN KEY (\`question_id\`) REFERENCES \`evaluations_questions\`(\`question_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`evaluations_sectors_questions\` ADD CONSTRAINT \`FK_sectors_rel_id\` FOREIGN KEY (\`question_id\`) REFERENCES \`evaluations_sectors\`(\`evaluation_sector_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`evaluations_promotions\` ADD CONSTRAINT \`FK_evaluation_promotion\` FOREIGN KEY (\`evaluation_id\`) REFERENCES \`evaluations\`(\`evaluation_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`evaluations_promotions\` ADD CONSTRAINT \`FK_positions_promotion\` FOREIGN KEY (\`position_propouse\`) REFERENCES \`users_hierarchy_positions\`(\`position_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`evaluations_promotions\` ADD CONSTRAINT \`FK_positions_promotion_approved\` FOREIGN KEY (\`position_approved\`) REFERENCES \`users_hierarchy_positions\`(\`position_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`evaluations_promotions\` ADD CONSTRAINT \`FK_promotion_user_id\` FOREIGN KEY (\`promotion_user_id\`) REFERENCES \`users\`(\`user_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`evaluations_promotions\` ADD CONSTRAINT \`FK_promotion_approved_user_id\` FOREIGN KEY (\`approved_by\`) REFERENCES \`users\`(\`user_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`evaluations_periods\` ADD CONSTRAINT \`FK_status_evaluations_period_id\` FOREIGN KEY (\`status_id\`) REFERENCES \`control_status\`(\`status_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`evaluations_periods\` DROP FOREIGN KEY \`FK_status_evaluations_period_id\``);
        await queryRunner.query(`ALTER TABLE \`evaluations_promotions\` DROP FOREIGN KEY \`FK_promotion_approved_user_id\``);
        await queryRunner.query(`ALTER TABLE \`evaluations_promotions\` DROP FOREIGN KEY \`FK_promotion_user_id\``);
        await queryRunner.query(`ALTER TABLE \`evaluations_promotions\` DROP FOREIGN KEY \`FK_positions_promotion_approved\``);
        await queryRunner.query(`ALTER TABLE \`evaluations_promotions\` DROP FOREIGN KEY \`FK_positions_promotion\``);
        await queryRunner.query(`ALTER TABLE \`evaluations_promotions\` DROP FOREIGN KEY \`FK_evaluation_promotion\``);
        await queryRunner.query(`ALTER TABLE \`evaluations_sectors_questions\` DROP FOREIGN KEY \`FK_sectors_rel_id\``);
        await queryRunner.query(`ALTER TABLE \`evaluations_sectors_questions\` DROP FOREIGN KEY \`FK_question_rel_id\``);
        await queryRunner.query(`ALTER TABLE \`evaluations_sectors_questions\` DROP FOREIGN KEY \`FK_department_questionsec_id\``);
        await queryRunner.query(`ALTER TABLE \`evaluations\` DROP FOREIGN KEY \`FK_evaluator_user_id\``);
        await queryRunner.query(`ALTER TABLE \`evaluations\` DROP FOREIGN KEY \`FK_evaluated_user_id\``);
        await queryRunner.query(`ALTER TABLE \`evaluations\` DROP FOREIGN KEY \`FK_details_evaluations\``);
        await queryRunner.query(`DROP TABLE \`evaluations_periods\``);
        await queryRunner.query(`DROP TABLE \`evaluations_promotions\``);
        await queryRunner.query(`DROP TABLE \`evaluations_sectors_questions\``);
        await queryRunner.query(`DROP TABLE \`evaluations_sectors\``);
        await queryRunner.query(`DROP TABLE \`evaluations_questions\``);
        await queryRunner.query(`DROP TABLE \`evaluations\``);
        await queryRunner.query(`DROP TABLE \`evaluations_details_user\``);
    }

}
