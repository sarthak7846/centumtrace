/*
  Warnings:

  - Added the required column `expiresAt` to the `EmailChangeVerification` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "EmailChangeVerification" ADD COLUMN     "expiresAt" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "resendCount" INTEGER NOT NULL DEFAULT 0;

-- CreateIndex
CREATE INDEX "EmailChangeVerification_userId_status_idx" ON "EmailChangeVerification"("userId", "status");
