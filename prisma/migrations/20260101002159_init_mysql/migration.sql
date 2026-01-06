-- DropForeignKey
ALTER TABLE `pendaftaran_mcu` DROP FOREIGN KEY `pendaftaran_mcu_no_rkm_medis_fkey`;

-- AlterTable
ALTER TABLE `pendaftaran_mcu` ADD COLUMN `no_rawat` VARCHAR(191) NULL,
    MODIFY `no_rkm_medis` VARCHAR(191) NULL;

-- AddForeignKey
ALTER TABLE `pendaftaran_mcu` ADD CONSTRAINT `pendaftaran_mcu_no_rkm_medis_fkey` FOREIGN KEY (`no_rkm_medis`) REFERENCES `pasien`(`no_rkm_medis`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pendaftaran_mcu` ADD CONSTRAINT `pendaftaran_mcu_no_rawat_fkey` FOREIGN KEY (`no_rawat`) REFERENCES `reg_periksa`(`no_rawat`) ON DELETE SET NULL ON UPDATE CASCADE;
