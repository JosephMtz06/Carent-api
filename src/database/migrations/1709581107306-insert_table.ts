import { MigrationInterface, QueryRunner } from "typeorm";

export class InsertTable1709581107306 implements MigrationInterface {
    name = 'InsertTable1709581107306'

    public async up(queryRunner: QueryRunner): Promise<void> {
        // await queryRunner.query()
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
