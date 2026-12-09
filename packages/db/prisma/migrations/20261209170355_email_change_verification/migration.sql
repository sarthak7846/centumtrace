/*
  Warnings:

  - The values [EXPIRED,EXHAUSTED,INVALIDATED] on the enum `EmailVerificationStatus` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `expiresAt` on the `EmailChangeVerification` table. All the data in the column will be lost.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "EmailVerificationStatus_new" AS ENUM ('PENDING', 'VERIFIED');
ALTER TABLE "public"."EmailChangeVerification" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "EmailChangeVerification" ALTER COLUMN "status" TYPE "EmailVerificationStatus_new" USING ("status"::text::"EmailVerificationStatus_new");
ALTER TYPE "EmailVerificationStatus" RENAME TO "EmailVerificationStatus_old";
ALTER TYPE "EmailVerificationStatus_new" RENAME TO "EmailVerificationStatus";
DROP TYPE "public"."EmailVerificationStatus_old";
ALTER TABLE "EmailChangeVerification" ALTER COLUMN "status" SET DEFAULT 'PENDING';
COMMIT;

-- AlterTable
ALTER TABLE "EmailChangeVerification" DROP COLUMN "expiresAt";
