import { MigrationInterface, QueryRunner } from "typeorm";

export class ConfigDatabase1709924889652 implements MigrationInterface {
    name = 'ConfigDatabase1709924889652'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`control_encrypts\` (\`encrypt_id\` int NOT NULL AUTO_INCREMENT, \`encrypt_key\` blob NOT NULL, \`encrypt_iv\` blob NOT NULL, PRIMARY KEY (\`encrypt_id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`control_nivels_position\` (\`nivel_id\` int NOT NULL AUTO_INCREMENT, \`nivel_description\` text NOT NULL, \`nivel_percen\` decimal(25,2) NOT NULL, PRIMARY KEY (\`nivel_id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`users_position_type\` (\`position_type_id\` int NOT NULL AUTO_INCREMENT, \`position_description\` text NOT NULL, PRIMARY KEY (\`position_type_id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`users_hierarchy_positions\` (\`position_id\` int NOT NULL AUTO_INCREMENT, \`position_name\` text NOT NULL, \`position_type_id\` int NULL, \`nivel_id\` int NULL, \`status_id\` int NULL, PRIMARY KEY (\`position_id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`users_address_states\` (\`state_id\` int NOT NULL AUTO_INCREMENT, \`state_name\` text NOT NULL, \`iso_31662\` varchar(4) NOT NULL, PRIMARY KEY (\`state_id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`users_address_municipalities\` (\`municipality_id\` int NOT NULL AUTO_INCREMENT, \`municipality_name\` text NOT NULL, \`state_id\` int NULL, PRIMARY KEY (\`municipality_id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`users_address_parishes\` (\`parish_id\` int NOT NULL AUTO_INCREMENT, \`parish_name\` text NOT NULL, \`municipality_id\` int NULL, PRIMARY KEY (\`parish_id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`users_identity_type\` (\`identity_type_id\` int NOT NULL AUTO_INCREMENT, \`identity_abbreviation\` varchar(5) NOT NULL, \`identity_description\` varchar(20) NOT NULL, PRIMARY KEY (\`identity_type_id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`users_identity\` (\`identity_id\` int NOT NULL AUTO_INCREMENT, \`identity_number\` varchar(255) NOT NULL, \`user_id\` int NULL, \`identity_type_id\` int NULL, PRIMARY KEY (\`identity_id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`users\` (\`user_id\` int NOT NULL AUTO_INCREMENT, \`user_code\` varchar(6) NOT NULL, \`password\` blob NOT NULL, \`time_change_password\` date NOT NULL DEFAULT ADDDATE(CURRENT_DATE, INTERVAL 90 DAY), \`first_name\` varchar(20) NOT NULL, \`second_name\` varchar(20) NOT NULL, \`first_surname\` varchar(20) NULL DEFAULT '', \`second_surname\` varchar(20) NULL DEFAULT '', \`birthday\` date NOT NULL, \`admission_date\` date NOT NULL DEFAULT CURRENT_DATE, \`departure_date\` date NULL, \`login_date\` date NOT NULL DEFAULT CURRENT_DATE, \`is_admin\` tinyint NOT NULL DEFAULT '0', \`position_id\` int NULL, \`department_id\` int NULL, \`parish_id\` int NULL, \`status_id\` int NULL, UNIQUE INDEX \`unique_fields\` (\`user_code\`), PRIMARY KEY (\`user_id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`users_contact\` (\`contact_id\` int NOT NULL AUTO_INCREMENT, \`primary_mail\` varchar(255) NOT NULL, \`secondary_mail\` varchar(255) NULL DEFAULT '', \`primary_phone\` varchar(30) NOT NULL, \`secondary_phone\` varchar(30) NULL DEFAULT '', \`user_id\` int NULL, PRIMARY KEY (\`contact_id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`users_hierarchy_departments\` (\`department_id\` int NOT NULL AUTO_INCREMENT, \`department_name\` text NOT NULL, \`department_order\` int NOT NULL, \`status_id\` int NULL, PRIMARY KEY (\`department_id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`control_status\` (\`status_id\` int NOT NULL AUTO_INCREMENT, \`status_description\` text NOT NULL, PRIMARY KEY (\`status_id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`config\` (\`config_id\` int NOT NULL AUTO_INCREMENT, \`config_description\` text NOT NULL, \`config_value\` blob NOT NULL, UNIQUE INDEX \`IDX_bd02d8c2dc2ee6d5bc589bc93f\` (\`config_description\`), PRIMARY KEY (\`config_id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`users_hierarchy_positions\` ADD CONSTRAINT \`FK_3de1b0fb6420122b2be3a764128\` FOREIGN KEY (\`position_type_id\`) REFERENCES \`users_position_type\`(\`position_type_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users_hierarchy_positions\` ADD CONSTRAINT \`FK_099dc1db64925a51457e1376b47\` FOREIGN KEY (\`nivel_id\`) REFERENCES \`control_nivels_position\`(\`nivel_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users_hierarchy_positions\` ADD CONSTRAINT \`FK_c483d82146c5f8f09618e07b596\` FOREIGN KEY (\`status_id\`) REFERENCES \`control_status\`(\`status_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users_address_municipalities\` ADD CONSTRAINT \`FK_c05843c0224d8943dfd075c0b08\` FOREIGN KEY (\`state_id\`) REFERENCES \`users_address_states\`(\`state_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users_address_parishes\` ADD CONSTRAINT \`FK_409f770006c73128e1e9048c433\` FOREIGN KEY (\`municipality_id\`) REFERENCES \`users_address_municipalities\`(\`municipality_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users_identity\` ADD CONSTRAINT \`FK_73c742b96f58f4424c58125cad9\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`user_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users_identity\` ADD CONSTRAINT \`FK_34a8cf48e6889cd574057539083\` FOREIGN KEY (\`identity_type_id\`) REFERENCES \`users_identity_type\`(\`identity_type_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users\` ADD CONSTRAINT \`FK_8e29a9d2f1fa57ebf1a4ce17353\` FOREIGN KEY (\`position_id\`) REFERENCES \`users_hierarchy_positions\`(\`position_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users\` ADD CONSTRAINT \`FK_0921d1972cf861d568f5271cd85\` FOREIGN KEY (\`department_id\`) REFERENCES \`users_hierarchy_departments\`(\`department_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users\` ADD CONSTRAINT \`FK_2fb61df49eec02c2d77a1c9a3d4\` FOREIGN KEY (\`parish_id\`) REFERENCES \`users_address_parishes\`(\`parish_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users\` ADD CONSTRAINT \`FK_9d295cb2f8df33c080e23acfb8f\` FOREIGN KEY (\`status_id\`) REFERENCES \`control_status\`(\`status_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users_contact\` ADD CONSTRAINT \`FK_72e7ccc492882c91de767c76432\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`user_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users_hierarchy_departments\` ADD CONSTRAINT \`FK_14eabee2e598e8db989c183c461\` FOREIGN KEY (\`status_id\`) REFERENCES \`control_status\`(\`status_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`users_hierarchy_departments\` DROP FOREIGN KEY \`FK_14eabee2e598e8db989c183c461\``);
        await queryRunner.query(`ALTER TABLE \`users_contact\` DROP FOREIGN KEY \`FK_72e7ccc492882c91de767c76432\``);
        await queryRunner.query(`ALTER TABLE \`users\` DROP FOREIGN KEY \`FK_9d295cb2f8df33c080e23acfb8f\``);
        await queryRunner.query(`ALTER TABLE \`users\` DROP FOREIGN KEY \`FK_2fb61df49eec02c2d77a1c9a3d4\``);
        await queryRunner.query(`ALTER TABLE \`users\` DROP FOREIGN KEY \`FK_0921d1972cf861d568f5271cd85\``);
        await queryRunner.query(`ALTER TABLE \`users\` DROP FOREIGN KEY \`FK_8e29a9d2f1fa57ebf1a4ce17353\``);
        await queryRunner.query(`ALTER TABLE \`users_identity\` DROP FOREIGN KEY \`FK_34a8cf48e6889cd574057539083\``);
        await queryRunner.query(`ALTER TABLE \`users_identity\` DROP FOREIGN KEY \`FK_73c742b96f58f4424c58125cad9\``);
        await queryRunner.query(`ALTER TABLE \`users_address_parishes\` DROP FOREIGN KEY \`FK_409f770006c73128e1e9048c433\``);
        await queryRunner.query(`ALTER TABLE \`users_address_municipalities\` DROP FOREIGN KEY \`FK_c05843c0224d8943dfd075c0b08\``);
        await queryRunner.query(`ALTER TABLE \`users_hierarchy_positions\` DROP FOREIGN KEY \`FK_c483d82146c5f8f09618e07b596\``);
        await queryRunner.query(`ALTER TABLE \`users_hierarchy_positions\` DROP FOREIGN KEY \`FK_099dc1db64925a51457e1376b47\``);
        await queryRunner.query(`ALTER TABLE \`users_hierarchy_positions\` DROP FOREIGN KEY \`FK_3de1b0fb6420122b2be3a764128\``);
        await queryRunner.query(`DROP INDEX \`IDX_bd02d8c2dc2ee6d5bc589bc93f\` ON \`config\``);
        await queryRunner.query(`DROP TABLE \`config\``);
        await queryRunner.query(`DROP TABLE \`control_status\``);
        await queryRunner.query(`DROP TABLE \`users_hierarchy_departments\``);
        await queryRunner.query(`DROP TABLE \`users_contact\``);
        await queryRunner.query(`DROP INDEX \`unique_fields\` ON \`users\``);
        await queryRunner.query(`DROP TABLE \`users\``);
        await queryRunner.query(`DROP TABLE \`users_identity\``);
        await queryRunner.query(`DROP TABLE \`users_identity_type\``);
        await queryRunner.query(`DROP TABLE \`users_address_parishes\``);
        await queryRunner.query(`DROP TABLE \`users_address_municipalities\``);
        await queryRunner.query(`DROP TABLE \`users_address_states\``);
        await queryRunner.query(`DROP TABLE \`users_hierarchy_positions\``);
        await queryRunner.query(`DROP TABLE \`users_position_type\``);
        await queryRunner.query(`DROP TABLE \`control_nivels_position\``);
        await queryRunner.query(`DROP TABLE \`control_encrypts\``);
    }

}
