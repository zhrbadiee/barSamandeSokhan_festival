/*
  Warnings:

  - A unique constraint covering the columns `[slug]` on the table `Festival` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `slug` to the `Festival` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Festival" ADD COLUMN     "requiresSubmission" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "seoDescription" TEXT,
ADD COLUMN     "seoTitle" TEXT,
ADD COLUMN     "slug" TEXT NOT NULL,
ADD COLUMN     "submissionTypes" TEXT[] DEFAULT ARRAY[]::TEXT[];

-- AlterTable
ALTER TABLE "FestivalCategory" ADD COLUMN     "requiresSubmission" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "submissionTypes" TEXT[] DEFAULT ARRAY[]::TEXT[];

-- CreateTable
CREATE TABLE "Submission" (
    "id" TEXT NOT NULL,
    "festivalId" TEXT NOT NULL,
    "categoryId" TEXT,
    "userId" TEXT NOT NULL,
    "submissionUrl" TEXT,
    "uploadedFileUrl" TEXT,
    "submissionType" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Submission_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Festival_slug_key" ON "Festival"("slug");

-- AddForeignKey
ALTER TABLE "Submission" ADD CONSTRAINT "Submission_festivalId_fkey" FOREIGN KEY ("festivalId") REFERENCES "Festival"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Submission" ADD CONSTRAINT "Submission_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "FestivalCategory"("id") ON DELETE SET NULL ON UPDATE CASCADE;
