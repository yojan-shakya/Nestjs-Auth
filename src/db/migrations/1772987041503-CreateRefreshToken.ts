import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateRefreshToken1772987041503 implements MigrationInterface {
    name = 'CreateRefreshToken1772987041503'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "refresh_token" ("refreshTokenId" character varying NOT NULL, "userId" integer NOT NULL, CONSTRAINT "PK_8e913e288156c133999341156ad" PRIMARY KEY ("userId"))`);
        await queryRunner.query(`ALTER TABLE "refresh_token" ADD CONSTRAINT "FK_8e913e288156c133999341156ad" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "refresh_token" DROP CONSTRAINT "FK_8e913e288156c133999341156ad"`);
        await queryRunner.query(`DROP TABLE "refresh_token"`);
    }

}
