import { MigrationInterface, QueryRunner } from "typeorm";

export class AddAutoIncrement1710441627177 implements MigrationInterface {
    name = 'AddAutoIncrement1710441627177'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`users_hierarchy_positions\` DROP FOREIGN KEY \`FK_3de1b0fb6420122b2be3a764128\``);
        await queryRunner.query(`ALTER TABLE \`users_hierarchy_positions\` DROP FOREIGN KEY \`FK_099dc1db64925a51457e1376b47\``);
        await queryRunner.query(`ALTER TABLE \`users_hierarchy_positions\` DROP FOREIGN KEY \`FK_c483d82146c5f8f09618e07b596\``);
        await queryRunner.query(`ALTER TABLE \`users_hierarchy_positions\` CHANGE \`position_type_id\` \`position_type_id\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`users_hierarchy_positions\` CHANGE \`nivel_id\` \`nivel_id\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`users_hierarchy_positions\` CHANGE \`status_id\` \`status_id\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`users_hierarchy_departments\` DROP FOREIGN KEY \`FK_14eabee2e598e8db989c183c461\``);
        await queryRunner.query(`ALTER TABLE \`users_hierarchy_departments\` CHANGE \`status_id\` \`status_id\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`users_address_municipalities\` DROP FOREIGN KEY \`FK_c05843c0224d8943dfd075c0b08\``);
        await queryRunner.query(`ALTER TABLE \`users_address_municipalities\` CHANGE \`state_id\` \`state_id\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`users_address_parishes\` DROP FOREIGN KEY \`FK_409f770006c73128e1e9048c433\``);
        await queryRunner.query(`ALTER TABLE \`users_address_parishes\` CHANGE \`municipality_id\` \`municipality_id\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`users\` DROP FOREIGN KEY \`FK_e134fffcefe19f60750bfc3ab87\``);
        await queryRunner.query(`ALTER TABLE \`users_identity\` DROP FOREIGN KEY \`FK_34a8cf48e6889cd574057539083\``);
        await queryRunner.query(`ALTER TABLE \`users_identity\` DROP PRIMARY KEY`);
        await queryRunner.query(`ALTER TABLE \`users_identity\` DROP COLUMN \`identity_id\``);
        await queryRunner.query(`ALTER TABLE \`users_identity\` ADD \`identity_id\` int NOT NULL PRIMARY KEY AUTO_INCREMENT`);
        await queryRunner.query(`ALTER TABLE \`users_identity\` CHANGE \`identity_type_id\` \`identity_type_id\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`users\` DROP FOREIGN KEY \`FK_c18f5403c9a980196686befd5dc\``);
        await queryRunner.query(`ALTER TABLE \`users_contact\` DROP PRIMARY KEY`);
        await queryRunner.query(`ALTER TABLE \`users_contact\` DROP COLUMN \`contact_id\``);
        await queryRunner.query(`ALTER TABLE \`users_contact\` ADD \`contact_id\` int NOT NULL PRIMARY KEY AUTO_INCREMENT`);
        await queryRunner.query(`ALTER TABLE \`users\` DROP FOREIGN KEY \`FK_8e29a9d2f1fa57ebf1a4ce17353\``);
        await queryRunner.query(`ALTER TABLE \`users\` DROP FOREIGN KEY \`FK_0921d1972cf861d568f5271cd85\``);
        await queryRunner.query(`ALTER TABLE \`users\` DROP FOREIGN KEY \`FK_2fb61df49eec02c2d77a1c9a3d4\``);
        await queryRunner.query(`ALTER TABLE \`users\` DROP FOREIGN KEY \`FK_9d295cb2f8df33c080e23acfb8f\``);
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`time_change_password\` \`time_change_password\` date NOT NULL DEFAULT ADDDATE(CURRENT_DATE, INTERVAL 90 DAY)`);
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`admission_date\` \`admission_date\` date NOT NULL DEFAULT CURRENT_DATE`);
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`departure_date\` \`departure_date\` date NULL`);
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`login_date\` \`login_date\` date NOT NULL DEFAULT CURRENT_DATE`);
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`position_id\` \`position_id\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`department_id\` \`department_id\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`parish_id\` \`parish_id\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`status_id\` \`status_id\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`contact_id\` \`contact_id\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`identity_id\` \`identity_id\` int NULL`);
        await queryRunner.query(`ALTER TABLE \`users_hierarchy_positions\` ADD CONSTRAINT \`FK_3de1b0fb6420122b2be3a764128\` FOREIGN KEY (\`position_type_id\`) REFERENCES \`users_position_type\`(\`position_type_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users_hierarchy_positions\` ADD CONSTRAINT \`FK_099dc1db64925a51457e1376b47\` FOREIGN KEY (\`nivel_id\`) REFERENCES \`control_nivels_position\`(\`nivel_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users_hierarchy_positions\` ADD CONSTRAINT \`FK_c483d82146c5f8f09618e07b596\` FOREIGN KEY (\`status_id\`) REFERENCES \`control_status\`(\`status_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users_hierarchy_departments\` ADD CONSTRAINT \`FK_14eabee2e598e8db989c183c461\` FOREIGN KEY (\`status_id\`) REFERENCES \`control_status\`(\`status_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users_address_municipalities\` ADD CONSTRAINT \`FK_c05843c0224d8943dfd075c0b08\` FOREIGN KEY (\`state_id\`) REFERENCES \`users_address_states\`(\`state_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users_address_parishes\` ADD CONSTRAINT \`FK_409f770006c73128e1e9048c433\` FOREIGN KEY (\`municipality_id\`) REFERENCES \`users_address_municipalities\`(\`municipality_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users_identity\` ADD CONSTRAINT \`FK_34a8cf48e6889cd574057539083\` FOREIGN KEY (\`identity_type_id\`) REFERENCES \`users_identity_type\`(\`identity_type_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users\` ADD CONSTRAINT \`FK_8e29a9d2f1fa57ebf1a4ce17353\` FOREIGN KEY (\`position_id\`) REFERENCES \`users_hierarchy_positions\`(\`position_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users\` ADD CONSTRAINT \`FK_0921d1972cf861d568f5271cd85\` FOREIGN KEY (\`department_id\`) REFERENCES \`users_hierarchy_departments\`(\`department_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users\` ADD CONSTRAINT \`FK_2fb61df49eec02c2d77a1c9a3d4\` FOREIGN KEY (\`parish_id\`) REFERENCES \`users_address_parishes\`(\`parish_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users\` ADD CONSTRAINT \`FK_9d295cb2f8df33c080e23acfb8f\` FOREIGN KEY (\`status_id\`) REFERENCES \`control_status\`(\`status_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users\` ADD CONSTRAINT \`FK_c18f5403c9a980196686befd5dc\` FOREIGN KEY (\`contact_id\`) REFERENCES \`users_contact\`(\`contact_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users\` ADD CONSTRAINT \`FK_e134fffcefe19f60750bfc3ab87\` FOREIGN KEY (\`identity_id\`) REFERENCES \`users_identity\`(\`identity_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`users\` DROP FOREIGN KEY \`FK_e134fffcefe19f60750bfc3ab87\``);
        await queryRunner.query(`ALTER TABLE \`users\` DROP FOREIGN KEY \`FK_c18f5403c9a980196686befd5dc\``);
        await queryRunner.query(`ALTER TABLE \`users\` DROP FOREIGN KEY \`FK_9d295cb2f8df33c080e23acfb8f\``);
        await queryRunner.query(`ALTER TABLE \`users\` DROP FOREIGN KEY \`FK_2fb61df49eec02c2d77a1c9a3d4\``);
        await queryRunner.query(`ALTER TABLE \`users\` DROP FOREIGN KEY \`FK_0921d1972cf861d568f5271cd85\``);
        await queryRunner.query(`ALTER TABLE \`users\` DROP FOREIGN KEY \`FK_8e29a9d2f1fa57ebf1a4ce17353\``);
        await queryRunner.query(`ALTER TABLE \`users_identity\` DROP FOREIGN KEY \`FK_34a8cf48e6889cd574057539083\``);
        await queryRunner.query(`ALTER TABLE \`users_address_parishes\` DROP FOREIGN KEY \`FK_409f770006c73128e1e9048c433\``);
        await queryRunner.query(`ALTER TABLE \`users_address_municipalities\` DROP FOREIGN KEY \`FK_c05843c0224d8943dfd075c0b08\``);
        await queryRunner.query(`ALTER TABLE \`users_hierarchy_departments\` DROP FOREIGN KEY \`FK_14eabee2e598e8db989c183c461\``);
        await queryRunner.query(`ALTER TABLE \`users_hierarchy_positions\` DROP FOREIGN KEY \`FK_c483d82146c5f8f09618e07b596\``);
        await queryRunner.query(`ALTER TABLE \`users_hierarchy_positions\` DROP FOREIGN KEY \`FK_099dc1db64925a51457e1376b47\``);
        await queryRunner.query(`ALTER TABLE \`users_hierarchy_positions\` DROP FOREIGN KEY \`FK_3de1b0fb6420122b2be3a764128\``);
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`identity_id\` \`identity_id\` int NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`contact_id\` \`contact_id\` int NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`status_id\` \`status_id\` int NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`parish_id\` \`parish_id\` int NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`department_id\` \`department_id\` int NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`position_id\` \`position_id\` int NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`login_date\` \`login_date\` date NOT NULL DEFAULT 'curdate()'`);
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`departure_date\` \`departure_date\` date NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`admission_date\` \`admission_date\` date NOT NULL DEFAULT 'curdate()'`);
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`time_change_password\` \`time_change_password\` date NOT NULL DEFAULT '(curdate() + interval 90 day)'`);
        await queryRunner.query(`ALTER TABLE \`users\` ADD CONSTRAINT \`FK_9d295cb2f8df33c080e23acfb8f\` FOREIGN KEY (\`status_id\`) REFERENCES \`control_status\`(\`status_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users\` ADD CONSTRAINT \`FK_2fb61df49eec02c2d77a1c9a3d4\` FOREIGN KEY (\`parish_id\`) REFERENCES \`users_address_parishes\`(\`parish_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users\` ADD CONSTRAINT \`FK_0921d1972cf861d568f5271cd85\` FOREIGN KEY (\`department_id\`) REFERENCES \`users_hierarchy_departments\`(\`department_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users\` ADD CONSTRAINT \`FK_8e29a9d2f1fa57ebf1a4ce17353\` FOREIGN KEY (\`position_id\`) REFERENCES \`users_hierarchy_positions\`(\`position_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users_contact\` DROP COLUMN \`contact_id\``);
        await queryRunner.query(`ALTER TABLE \`users_contact\` ADD \`contact_id\` int NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`users_contact\` ADD PRIMARY KEY (\`contact_id\`)`);
        await queryRunner.query(`ALTER TABLE \`users\` ADD CONSTRAINT \`FK_c18f5403c9a980196686befd5dc\` FOREIGN KEY (\`contact_id\`) REFERENCES \`users_contact\`(\`contact_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users_identity\` CHANGE \`identity_type_id\` \`identity_type_id\` int NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`users_identity\` DROP COLUMN \`identity_id\``);
        await queryRunner.query(`ALTER TABLE \`users_identity\` ADD \`identity_id\` int NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`users_identity\` ADD PRIMARY KEY (\`identity_id\`)`);
        await queryRunner.query(`ALTER TABLE \`users_identity\` ADD CONSTRAINT \`FK_34a8cf48e6889cd574057539083\` FOREIGN KEY (\`identity_type_id\`) REFERENCES \`users_identity_type\`(\`identity_type_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users\` ADD CONSTRAINT \`FK_e134fffcefe19f60750bfc3ab87\` FOREIGN KEY (\`identity_id\`) REFERENCES \`users_identity\`(\`identity_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users_address_parishes\` CHANGE \`municipality_id\` \`municipality_id\` int NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`users_address_parishes\` ADD CONSTRAINT \`FK_409f770006c73128e1e9048c433\` FOREIGN KEY (\`municipality_id\`) REFERENCES \`users_address_municipalities\`(\`municipality_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users_address_municipalities\` CHANGE \`state_id\` \`state_id\` int NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`users_address_municipalities\` ADD CONSTRAINT \`FK_c05843c0224d8943dfd075c0b08\` FOREIGN KEY (\`state_id\`) REFERENCES \`users_address_states\`(\`state_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users_hierarchy_departments\` CHANGE \`status_id\` \`status_id\` int NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`users_hierarchy_departments\` ADD CONSTRAINT \`FK_14eabee2e598e8db989c183c461\` FOREIGN KEY (\`status_id\`) REFERENCES \`control_status\`(\`status_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users_hierarchy_positions\` CHANGE \`status_id\` \`status_id\` int NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`users_hierarchy_positions\` CHANGE \`nivel_id\` \`nivel_id\` int NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`users_hierarchy_positions\` CHANGE \`position_type_id\` \`position_type_id\` int NULL DEFAULT 'NULL'`);
        await queryRunner.query(`ALTER TABLE \`users_hierarchy_positions\` ADD CONSTRAINT \`FK_c483d82146c5f8f09618e07b596\` FOREIGN KEY (\`status_id\`) REFERENCES \`control_status\`(\`status_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users_hierarchy_positions\` ADD CONSTRAINT \`FK_099dc1db64925a51457e1376b47\` FOREIGN KEY (\`nivel_id\`) REFERENCES \`control_nivels_position\`(\`nivel_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`users_hierarchy_positions\` ADD CONSTRAINT \`FK_3de1b0fb6420122b2be3a764128\` FOREIGN KEY (\`position_type_id\`) REFERENCES \`users_position_type\`(\`position_type_id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
