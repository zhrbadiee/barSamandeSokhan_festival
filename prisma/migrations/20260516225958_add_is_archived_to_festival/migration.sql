/*
  Warnings:

  - The values [REGISTRATION_OPEN,REGISTRATION_CLOSED,FINISHED,ARCHIVED] on the enum `FestivalStatus` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "FestivalStatus_new" AS ENUM ('DRAFT', 'ACTIVE');
ALTER TABLE "public"."Festival" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "Festival" ALTER COLUMN "status" TYPE "FestivalStatus_new" USING ("status"::text::"FestivalStatus_new");
ALTER TYPE "FestivalStatus" RENAME TO "FestivalStatus_old";
ALTER TYPE "FestivalStatus_new" RENAME TO "FestivalStatus";
DROP TYPE "public"."FestivalStatus_old";
ALTER TABLE "Festival" ALTER COLUMN "status" SET DEFAULT 'DRAFT';
COMMIT;

-- AlterTable
ALTER TABLE "Festival" ADD COLUMN     "isArchived" BOOLEAN NOT NULL DEFAULT false;
