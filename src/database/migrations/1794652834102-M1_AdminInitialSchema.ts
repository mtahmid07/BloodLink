import { MigrationInterface, QueryRunner } from "typeorm";

export class M1AdminInitialSchema1794652834102 implements MigrationInterface {
    name = 'M1AdminInitialSchema1794652834102'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "hospitals" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "address" character varying NOT NULL, "city" character varying NOT NULL, "phone" character varying NOT NULL, "license_no" character varying NOT NULL, "is_verified" boolean NOT NULL DEFAULT false, "created_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_21b8992658164a29f586500ca2e" UNIQUE ("license_no"), CONSTRAINT "PK_02738c80d71453bc3e369a01766" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."hospital_staff_status_enum" AS ENUM('INVITED', 'ACTIVE', 'REVOKED')`);
        await queryRunner.query(`CREATE TABLE "hospital_staff" ("id" SERIAL NOT NULL, "hospital_id" integer NOT NULL, "user_id" integer, "invite_code" character varying NOT NULL, "designation" character varying NOT NULL, "status" "public"."hospital_staff_status_enum" NOT NULL DEFAULT 'INVITED', "created_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_4d9062b070a533aac2749a4fa69" UNIQUE ("user_id"), CONSTRAINT "UQ_d557bd784d3470f6aa5ffa79e98" UNIQUE ("invite_code"), CONSTRAINT "REL_4d9062b070a533aac2749a4fa6" UNIQUE ("user_id"), CONSTRAINT "PK_0bce34f374f8a52a077cbb1316d" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."abuse_reports_reason_enum" AS ENUM('FAKE_REQUEST', 'HARASSMENT', 'SPAM', 'FALSE_INFORMATION', 'OTHER')`);
        await queryRunner.query(`CREATE TYPE "public"."abuse_reports_status_enum" AS ENUM('OPEN', 'UNDER_REVIEW', 'ACTION_TAKEN', 'DISMISSED')`);
        await queryRunner.query(`CREATE TABLE "abuse_reports" ("id" SERIAL NOT NULL, "reporter_id" integer NOT NULL, "target_user_id" integer NOT NULL, "reason" "public"."abuse_reports_reason_enum" NOT NULL, "details" character varying(1000) NOT NULL, "status" "public"."abuse_reports_status_enum" NOT NULL DEFAULT 'OPEN', "resolution_note" character varying, "resolved_by" integer, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_6b8915bc224228819303a1205d4" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."users_role_enum" AS ENUM('ADMIN', 'HOSPITAL_STAFF', 'REQUESTER', 'DONOR')`);
        await queryRunner.query(`CREATE TABLE "users" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "email" character varying NOT NULL, "phone" character varying NOT NULL, "password_hash" character varying NOT NULL, "role" "public"."users_role_enum" NOT NULL DEFAULT 'REQUESTER', "is_active" boolean NOT NULL DEFAULT true, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3" UNIQUE ("email"), CONSTRAINT "UQ_a000cca60bcf04454e727699490" UNIQUE ("phone"), CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "hospital_staff" ADD CONSTRAINT "FK_72211cfa6e2065f2d87059f3f6c" FOREIGN KEY ("hospital_id") REFERENCES "hospitals"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "hospital_staff" ADD CONSTRAINT "FK_4d9062b070a533aac2749a4fa69" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "abuse_reports" ADD CONSTRAINT "FK_b2b47a4aa2fde6b7e67ac2167d7" FOREIGN KEY ("reporter_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "abuse_reports" ADD CONSTRAINT "FK_1e6fdc9da60b43302b23b83e071" FOREIGN KEY ("target_user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "abuse_reports" DROP CONSTRAINT "FK_1e6fdc9da60b43302b23b83e071"`);
        await queryRunner.query(`ALTER TABLE "abuse_reports" DROP CONSTRAINT "FK_b2b47a4aa2fde6b7e67ac2167d7"`);
        await queryRunner.query(`ALTER TABLE "hospital_staff" DROP CONSTRAINT "FK_4d9062b070a533aac2749a4fa69"`);
        await queryRunner.query(`ALTER TABLE "hospital_staff" DROP CONSTRAINT "FK_72211cfa6e2065f2d87059f3f6c"`);
        await queryRunner.query(`DROP TABLE "users"`);
        await queryRunner.query(`DROP TYPE "public"."users_role_enum"`);
        await queryRunner.query(`DROP TABLE "abuse_reports"`);
        await queryRunner.query(`DROP TYPE "public"."abuse_reports_status_enum"`);
        await queryRunner.query(`DROP TYPE "public"."abuse_reports_reason_enum"`);
        await queryRunner.query(`DROP TABLE "hospital_staff"`);
        await queryRunner.query(`DROP TYPE "public"."hospital_staff_status_enum"`);
        await queryRunner.query(`DROP TABLE "hospitals"`);
    }

}
