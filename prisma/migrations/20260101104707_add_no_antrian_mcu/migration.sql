/*
  Warnings:

  - Added the required column `noAntrian` to the `pendaftaran_mcu` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `pendaftaran_mcu` ADD COLUMN `noAntrian` VARCHAR(191) NOT NULL;
