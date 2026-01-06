/*
  Warnings:

  - The primary key for the `pasien` table will be changed. If it partially fails, the table could be left without primary key constraint.

*/
-- AlterTable
ALTER TABLE `pasien` DROP PRIMARY KEY,
    MODIFY `no_rkm_medis` VARCHAR(191) NOT NULL,
    ADD PRIMARY KEY (`no_rkm_medis`);
