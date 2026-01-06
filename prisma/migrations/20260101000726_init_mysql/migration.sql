-- CreateTable
CREATE TABLE `User` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,
    `foto` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `password` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `User_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `reg_periksa` (
    `no_reg` VARCHAR(191) NOT NULL,
    `no_rawat` VARCHAR(191) NOT NULL,
    `tgl_registrasi` DATETIME(3) NOT NULL,
    `jam_reg` DATETIME(3) NOT NULL,
    `kd_dokter` VARCHAR(191) NOT NULL,
    `no_rkm_medis` VARCHAR(191) NOT NULL,
    `kd_poli` VARCHAR(191) NOT NULL,
    `p_jawab` VARCHAR(191) NOT NULL,
    `almt_pj` VARCHAR(191) NOT NULL,
    `hubunganpj` VARCHAR(191) NOT NULL,
    `biaya_reg` VARCHAR(191) NOT NULL,
    `stts` VARCHAR(191) NOT NULL,
    `stts_daftar` VARCHAR(191) NOT NULL,
    `status_lanjut` VARCHAR(191) NOT NULL,
    `kd_pj` VARCHAR(191) NOT NULL,
    `umurdaftar` VARCHAR(191) NOT NULL,
    `sttsumur` VARCHAR(191) NOT NULL,
    `status_bayar` VARCHAR(191) NOT NULL,
    `status_poli` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `reg_periksa_no_rawat_key`(`no_rawat`),
    INDEX `reg_periksa_no_rkm_medis_idx`(`no_rkm_medis`),
    PRIMARY KEY (`no_reg`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pendaftaran_mcu` (
    `kode` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `nik` VARCHAR(191) NOT NULL,
    `jenisKelamin` VARCHAR(191) NOT NULL,
    `tempatLahir` VARCHAR(191) NOT NULL,
    `tanggalLahir` DATETIME(3) NOT NULL,
    `alamat` VARCHAR(191) NOT NULL,
    `anakAnggota` BOOLEAN NOT NULL,
    `paketMCU` VARCHAR(191) NOT NULL,
    `keteranganMCU` VARCHAR(191) NOT NULL,
    `biaya` INTEGER NOT NULL,
    `tanggalPeriksa` DATETIME(3) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,
    `no_rkm_medis` VARCHAR(20) NULL,

    UNIQUE INDEX `pendaftaran_mcu_nik_key`(`nik`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pasien` (
    `no_rkm_medis` VARCHAR(20) NOT NULL,
    `nm_pasien` VARCHAR(191) NOT NULL,
    `no_ktp` VARCHAR(191) NOT NULL,
    `jk` VARCHAR(191) NOT NULL,
    `tmp_lahir` VARCHAR(191) NOT NULL,
    `tgl_lahir` DATETIME(3) NOT NULL,
    `nm_ibu` VARCHAR(191) NOT NULL,
    `alamat` VARCHAR(191) NOT NULL,
    `gol_darah` VARCHAR(191) NOT NULL,
    `pekerjaan` VARCHAR(191) NOT NULL,
    `stts_nikah` VARCHAR(191) NOT NULL,
    `agama` VARCHAR(191) NOT NULL,
    `tgl_daftar` DATETIME(3) NOT NULL,
    `no_tlp` VARCHAR(191) NOT NULL,
    `umur` VARCHAR(191) NOT NULL,
    `pnd` VARCHAR(191) NOT NULL,
    `keluarga` VARCHAR(191) NOT NULL,
    `namakeluarga` VARCHAR(191) NOT NULL,
    `kd_pj` VARCHAR(191) NOT NULL,
    `no_peserta` VARCHAR(191) NOT NULL,
    `kd_kel` VARCHAR(191) NOT NULL,
    `kd_kec` VARCHAR(191) NOT NULL,
    `kd_kab` VARCHAR(191) NOT NULL,
    `pekerjaanpj` VARCHAR(191) NOT NULL,
    `alamatpj` VARCHAR(191) NOT NULL,
    `kelurahanpj` VARCHAR(191) NOT NULL,
    `kecamatanpj` VARCHAR(191) NOT NULL,
    `kabupatenpj` VARCHAR(191) NOT NULL,
    `perusahaan_pasien` VARCHAR(191) NOT NULL,
    `suku_bangsa` VARCHAR(191) NOT NULL,
    `bahasa_pasien` VARCHAR(191) NOT NULL,
    `cacat_fisik` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `nip` VARCHAR(191) NOT NULL,
    `kd_prop` VARCHAR(191) NOT NULL,
    `propinsipj` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Pasien_no_ktp_key`(`no_ktp`),
    PRIMARY KEY (`no_rkm_medis`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Cabang` (
    `kode` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `alamat_1` VARCHAR(191) NOT NULL,
    `alamat_2` VARCHAR(191) NULL,
    `kode_pos` VARCHAR(191) NOT NULL,
    `no_telp` VARCHAR(191) NOT NULL,
    `status` BOOLEAN NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `Cabang_nama_deleted_at_key`(`nama`, `deleted_at`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Kewarganegaraan` (
    `kode` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `Kewarganegaraan_nama_deleted_at_key`(`nama`, `deleted_at`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Wilayah` (
    `kode` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `Wilayah_nama_deleted_at_key`(`nama`, `deleted_at`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Kecamatan` (
    `kode` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `kode_wilayah` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `Kecamatan_nama_deleted_at_key`(`nama`, `deleted_at`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Pekerjaan` (
    `kode` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `Pekerjaan_nama_deleted_at_key`(`nama`, `deleted_at`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Donor` (
    `kode` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `alamat_1` VARCHAR(191) NOT NULL,
    `alamat_2` VARCHAR(191) NULL,
    `kode_pos` VARCHAR(191) NOT NULL,
    `tanggal_lahir` DATE NOT NULL,
    `jenis_kelamin` ENUM('Pria', 'Wanita') NOT NULL,
    `kode_kewarganegaraan` VARCHAR(191) NOT NULL,
    `kode_wilayah` VARCHAR(191) NOT NULL,
    `kode_kecamatan` VARCHAR(191) NOT NULL,
    `kode_pekerjaan` VARCHAR(191) NOT NULL,
    `agama` ENUM('Islam', 'Kristen', 'Katholik', 'Hindu', 'Buddha', 'Konghucu') NOT NULL,
    `no_telp` VARCHAR(191) NOT NULL,
    `no_ktp` VARCHAR(191) NOT NULL,
    `no_sim` VARCHAR(191) NULL,
    `golongan_darah` ENUM('A', 'B', 'AB', 'O') NOT NULL,
    `rhesus` ENUM('+', '-') NOT NULL,
    `golongan_darah_lain` ENUM('C', 'D', 'Negatif', 'E', 'c', 'e', 'K', 'k', 'Fya', 'Fyb', 'Jka', 'Jkb', 'M', 'N', 'S', 'P1', 'Lea', 'Leb', 'LeaDanLeb', 'ColdAglutinin', 'NonDetected', 'AllPositifPnl') NULL,
    `golongan_rhesus` ENUM('+', '-') NULL,
    `cekal` VARCHAR(191) NULL,
    `tanggal_cekal` DATETIME(3) NULL,
    `no_cekal` VARCHAR(191) NULL,
    `penghargaan` INTEGER NULL,
    `donor_ke` INTEGER NOT NULL DEFAULT 1,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `Donor_no_cekal_key`(`no_cekal`),
    UNIQUE INDEX `Donor_nama_no_ktp_no_sim_deleted_at_key`(`nama`, `no_ktp`, `no_sim`, `deleted_at`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Jabatan` (
    `kode` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `Jabatan_nama_key`(`nama`),
    UNIQUE INDEX `Jabatan_nama_deleted_at_key`(`nama`, `deleted_at`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `TrialBalance` (
    `kode` VARCHAR(191) NOT NULL,
    `saDebet` DOUBLE NOT NULL DEFAULT 0,
    `saKredit` DOUBLE NOT NULL DEFAULT 0,
    `debet` DOUBLE NOT NULL DEFAULT 0,
    `kredit` DOUBLE NOT NULL DEFAULT 0,
    `laba_Debet` DOUBLE NOT NULL DEFAULT 0,
    `laba_Kredit` DOUBLE NOT NULL DEFAULT 0,
    `neraca_Debet` DOUBLE NOT NULL DEFAULT 0,
    `neraca_Kredit` DOUBLE NOT NULL DEFAULT 0,
    `kategori1` VARCHAR(191) NULL,
    `kategori2` VARCHAR(191) NULL,
    `pos_saldo` VARCHAR(191) NULL,
    `pos_laporan` VARCHAR(191) NULL,
    `coaId` VARCHAR(191) NOT NULL,
    `nama_akun` VARCHAR(191) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `TrialBalance_coaId_key`(`coaId`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Coa` (
    `kd_coa` VARCHAR(191) NOT NULL,
    `kategori_1` VARCHAR(191) NOT NULL,
    `kategori_2` VARCHAR(191) NOT NULL,
    `nama_akun` VARCHAR(191) NOT NULL,
    `possaldo` ENUM('D', 'K') NOT NULL,
    `poslaporan` ENUM('LR', 'NR') NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `Coa_nama_akun_key`(`nama_akun`),
    PRIMARY KEY (`kd_coa`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ProgramKerja` (
    `kode` VARCHAR(191) NOT NULL,
    `nama_program` VARCHAR(191) NOT NULL,
    `keterangan` VARCHAR(191) NULL,
    `picId` VARCHAR(191) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `KasKeluar` (
    `kode` VARCHAR(191) NOT NULL,
    `program_kerja` VARCHAR(191) NOT NULL,
    `dokumen` VARCHAR(191) NOT NULL,
    `dibayar_ke` VARCHAR(191) NOT NULL,
    `ref_an` VARCHAR(191) NOT NULL,
    `rekning_kas` VARCHAR(191) NOT NULL,
    `transaksi` VARCHAR(191) NOT NULL,
    `nominal` VARCHAR(191) NOT NULL,
    `keterangan` VARCHAR(191) NOT NULL,
    `tgl` DATETIME(3) NULL,
    `kode_program` VARCHAR(191) NULL,
    `nama_akun` VARCHAR(191) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `KasMasuk` (
    `kode` VARCHAR(191) NOT NULL,
    `program_kerja` VARCHAR(191) NOT NULL,
    `dokumen` VARCHAR(191) NOT NULL,
    `ref_an` VARCHAR(191) NOT NULL,
    `rekning_kas` VARCHAR(191) NOT NULL,
    `transaksi` VARCHAR(191) NOT NULL,
    `nominal` VARCHAR(191) NOT NULL,
    `keterangan` VARCHAR(191) NOT NULL,
    `tgl` DATETIME(3) NULL,
    `kode_program` VARCHAR(191) NULL,
    `nama_akun` VARCHAR(191) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Penyesuaian` (
    `kode` VARCHAR(191) NOT NULL,
    `program_kerja` VARCHAR(191) NOT NULL,
    `dokumen` VARCHAR(191) NULL,
    `ref_bayar` VARCHAR(191) NOT NULL,
    `transaksi_coa` VARCHAR(191) NOT NULL,
    `nominal_debit` VARCHAR(191) NOT NULL,
    `nominal_kredit` VARCHAR(191) NOT NULL,
    `keterangan` VARCHAR(191) NOT NULL,
    `jenis_saldo` ENUM('SaldoAwal', 'Lainnya') NOT NULL,
    `tgl` DATETIME(3) NULL,
    `kode_program` VARCHAR(191) NULL,
    `nama_akun` VARCHAR(191) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Rekanan` (
    `kode` VARCHAR(191) NOT NULL,
    `nama_rekanan` VARCHAR(191) NOT NULL,
    `kategori` VARCHAR(191) NOT NULL,
    `tlp` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `alamat` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `Rekanan_nama_rekanan_key`(`nama_rekanan`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `BagianPetugas` (
    `kode` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `BagianPetugas_nama_deleted_at_key`(`nama`, `deleted_at`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Petugas` (
    `kode` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `password` VARCHAR(191) NOT NULL,
    `alamat_1` VARCHAR(191) NOT NULL,
    `alamat_2` VARCHAR(191) NULL,
    `kode_pos` VARCHAR(191) NOT NULL,
    `no_telp` VARCHAR(191) NOT NULL,
    `kode_cabang` VARCHAR(191) NOT NULL,
    `kode_jabatan` VARCHAR(191) NOT NULL,
    `kode_bagian` VARCHAR(191) NOT NULL,
    `tanda_tangan` VARCHAR(191) NOT NULL,
    `kode_kerja` VARCHAR(191) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `Petugas_nama_deleted_at_key`(`nama`, `deleted_at`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `LogDonor` (
    `kode` VARCHAR(191) NOT NULL,
    `kode_cabang` VARCHAR(191) NOT NULL,
    `kode_donor` VARCHAR(191) NOT NULL,
    `kode_petugas_registrasi` VARCHAR(191) NOT NULL,
    `next_step` ENUM('Dokter', 'Konseling', 'HB', 'Aftap', 'Rejected') NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `PemeriksaanDokter` (
    `kode` VARCHAR(191) NOT NULL,
    `kode_log_donor` VARCHAR(191) NOT NULL,
    `kode_dokter` VARCHAR(191) NULL,
    `kode_donor` VARCHAR(191) NOT NULL,
    `nomor_ruangan` INTEGER NULL,
    `status` ENUM('Pending', 'Ongoing', 'Approved', 'Rejected', 'Cancelled') NOT NULL DEFAULT 'Pending',
    `sistole` INTEGER NULL,
    `diastole` INTEGER NULL,
    `puasa` BOOLEAN NULL,
    `nadi` INTEGER NULL,
    `suhu` DOUBLE NULL,
    `tinggi_badan` DOUBLE NULL,
    `berat_badan` DOUBLE NULL,
    `ecg` VARCHAR(191) NULL,
    `alasan` VARCHAR(191) NULL,
    `jenis_kantong` VARCHAR(191) NULL,
    `keterangan` VARCHAR(191) NULL,
    `sampling` VARCHAR(191) NULL,
    `data_kuisioner` VARCHAR(191) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `PemeriksaanDokter_kode_log_donor_key`(`kode_log_donor`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `PemeriksaanHB` (
    `kode` VARCHAR(191) NOT NULL,
    `kode_log_donor` VARCHAR(191) NOT NULL,
    `kode_dokter` VARCHAR(191) NULL,
    `kode_donor` VARCHAR(191) NOT NULL,
    `status` ENUM('Pending', 'Ongoing', 'Approved', 'Rejected', 'Cancelled') NOT NULL DEFAULT 'Pending',
    `screening` VARCHAR(191) NULL,
    `metode` VARCHAR(191) NULL,
    `hb_meter` DOUBLE NULL,
    `trombosit` INTEGER NULL,
    `lecosit` INTEGER NULL,
    `eritrosit` INTEGER NULL,
    `hematocrit` INTEGER NULL,
    `lengan` VARCHAR(191) NULL,
    `golongan_darah` ENUM('A', 'B', 'AB', 'O') NULL,
    `rhesus` ENUM('+', '-') NULL,
    `alasan_ditolak` VARCHAR(191) NULL,
    `sampling` VARCHAR(191) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `PemeriksaanHB_kode_log_donor_key`(`kode_log_donor`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `PemeriksaanKonseling` (
    `kode` VARCHAR(191) NOT NULL,
    `kode_log_donor` VARCHAR(191) NOT NULL,
    `kode_konselor` VARCHAR(191) NULL,
    `kode_donor` VARCHAR(191) NOT NULL,
    `status` ENUM('Pending', 'Ongoing', 'Approved', 'Rejected', 'Cancelled') NOT NULL DEFAULT 'Pending',
    `tanggal_aftap` DATETIME(3) NULL,
    `jenis_periksa` VARCHAR(191) NULL,
    `status_periksa` VARCHAR(191) NULL,
    `hasil_pantau` VARCHAR(191) NULL,
    `nilai_od` DOUBLE NULL,
    `nilai_cov` DOUBLE NULL,
    `cekal` BOOLEAN NULL,
    `kesimpulan` VARCHAR(191) NULL,
    `catatan` VARCHAR(191) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `PemeriksaanKonseling_kode_log_donor_key`(`kode_log_donor`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Aftap` (
    `kode` VARCHAR(191) NOT NULL,
    `kode_log_donor` VARCHAR(191) NOT NULL,
    `kode_dokter` VARCHAR(191) NULL,
    `kode_donor` VARCHAR(191) NOT NULL,
    `status` ENUM('Pending', 'Ongoing', 'Approved', 'Rejected', 'Cancelled') NOT NULL DEFAULT 'Pending',
    `kode_asal_darah` VARCHAR(191) NULL,
    `alamat_surat` VARCHAR(191) NULL,
    `jenis_donor` VARCHAR(191) NULL,
    `cara_ambil` VARCHAR(191) NULL,
    `reaksi_donor` VARCHAR(191) NULL,
    `lain_lain` VARCHAR(191) NULL,
    `no_kantong` VARCHAR(191) NULL,
    `no_selang` VARCHAR(191) NULL,
    `lot` VARCHAR(191) NULL,
    `sample_darah` BOOLEAN NULL,
    `kantong_penuh` VARCHAR(191) NULL,
    `darah_lancar` BOOLEAN NULL,
    `penusukan_sulit` BOOLEAN NULL,
    `cuci_tangan` BOOLEAN NULL,
    `donor_sewaktu_waktu` BOOLEAN NULL,
    `bersedia_dikirim_surat` BOOLEAN NULL,
    `keterangan` VARCHAR(191) NULL,
    `id_hemoscale` INTEGER NULL,
    `jam_mulai` DATETIME(3) NULL,
    `jam_selesai` DATETIME(3) NULL,
    `validasi_kantong_darah` VARCHAR(191) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `Aftap_kode_log_donor_key`(`kode_log_donor`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ProduksiKantongDarah` (
    `kode` VARCHAR(191) NOT NULL,
    `kode_kantong_darah` VARCHAR(191) NOT NULL,
    `nomor_lot` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `KantongDarahHasilProduksi` (
    `kode` VARCHAR(191) NOT NULL,
    `kode_kantong_darah` VARCHAR(191) NOT NULL,
    `kode_log_donor` VARCHAR(191) NULL,
    `kode_produksi_kantong_darah` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `KantongDarah` (
    `kode` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `merk` VARCHAR(191) NOT NULL,
    `harga_satuan` INTEGER NOT NULL,
    `stok` INTEGER NOT NULL,
    `min_stok` INTEGER NOT NULL,
    `stok_aftap` INTEGER NOT NULL DEFAULT 0,
    `stok_produksi` INTEGER NOT NULL DEFAULT 0,
    `stok_hasil_produksi` INTEGER NOT NULL DEFAULT 0,
    `jenis_kantong` VARCHAR(191) NOT NULL,
    `tipe_jenis_kantong` VARCHAR(191) NOT NULL,
    `ukuran_kantong` VARCHAR(191) NOT NULL,
    `duplikat_cetak` INTEGER NOT NULL,
    `kode_cabang` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `KantongDarah_nama_deleted_at_key`(`nama`, `deleted_at`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `LogDonorPetugas` (
    `kode_log_donor` VARCHAR(191) NOT NULL,
    `kode_petugas` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    PRIMARY KEY (`kode_log_donor`, `kode_petugas`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `HakAkses` (
    `kode` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `description` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `HakAkses_nama_deleted_at_key`(`nama`, `deleted_at`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `HakAksesPetugas` (
    `kode_petugas` VARCHAR(191) NOT NULL,
    `kode_hak_akses` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    PRIMARY KEY (`kode_petugas`, `kode_hak_akses`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `KelompokBarang` (
    `kode` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `KelompokBarang_nama_deleted_at_key`(`nama`, `deleted_at`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Barang` (
    `kode` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `satuan` VARCHAR(191) NOT NULL,
    `stok` INTEGER NOT NULL,
    `harga_satuan` INTEGER NOT NULL,
    `min_stok` INTEGER NOT NULL,
    `jenis_barang` ENUM('KantongDarah', 'Buku', 'Meja', 'Kursi', 'Kertas', 'LainLain') NOT NULL,
    `kode_cabang` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `Barang_nama_deleted_at_key`(`nama`, `deleted_at`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `PemakaianBarang` (
    `kode` VARCHAR(191) NOT NULL,
    `tgl_pemakaian` DATETIME(3) NOT NULL,
    `jumlah_pakai` INTEGER NOT NULL,
    `keterangan` VARCHAR(191) NULL,
    `kode_pengajuan` VARCHAR(191) NOT NULL,
    `kode_barang` VARCHAR(191) NOT NULL,
    `nama_barang` VARCHAR(191) NOT NULL,
    `user_input` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    INDEX `PemakaianBarang_kode_pengajuan_idx`(`kode_pengajuan`),
    INDEX `PemakaianBarang_kode_barang_idx`(`kode_barang`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Supplier` (
    `kode` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `alamat` VARCHAR(191) NOT NULL,
    `no_telp` VARCHAR(191) NOT NULL,
    `status` VARCHAR(191) NOT NULL DEFAULT 'active',
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `Supplier_nama_deleted_at_key`(`nama`, `deleted_at`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `PermintaanSupplier` (
    `no_permintaan` VARCHAR(191) NOT NULL,
    `tgl_permintaan` DATETIME(3) NOT NULL,
    `kode_supplier` VARCHAR(191) NOT NULL,
    `kode_barang` VARCHAR(191) NOT NULL,
    `qty` INTEGER NOT NULL,
    `satuan` VARCHAR(191) NOT NULL,
    `status` VARCHAR(191) NOT NULL DEFAULT 'DRAFT',
    `keterangan` VARCHAR(191) NULL,
    `user_input` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `PermintaanSupplier_no_permintaan_deleted_at_key`(`no_permintaan`, `deleted_at`),
    PRIMARY KEY (`no_permintaan`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Anggaran` (
    `kode` VARCHAR(191) NOT NULL,
    `tgl_input` DATETIME(3) NOT NULL,
    `tahun_anggaran` VARCHAR(4) NOT NULL,
    `keterangan` VARCHAR(191) NOT NULL,
    `nilai_anggaran` INTEGER NOT NULL,
    `user_input` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `Anggaran_tahun_anggaran_deleted_at_key`(`tahun_anggaran`, `deleted_at`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `PengajuanSupplier` (
    `kode` VARCHAR(191) NOT NULL,
    `tgl_pengajuan` DATETIME(3) NOT NULL,
    `jenis_pengajuan` VARCHAR(191) NOT NULL,
    `status` INTEGER NOT NULL,
    `tgl_evaluasi` DATETIME(3) NOT NULL,
    `user_input` VARCHAR(191) NOT NULL,
    `user_proses` VARCHAR(191) NOT NULL,
    `kode_supplier` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Dokumentasi` (
    `kode` VARCHAR(191) NOT NULL,
    `uri_text` TEXT NOT NULL,
    `kode_pengajuan` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Dokumentasi_kode_pengajuan_key`(`kode_pengajuan`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `PengajuanBarang` (
    `kode` VARCHAR(191) NOT NULL,
    `tgl_pengajuan` DATETIME(3) NOT NULL,
    `jenis_pengajuan` ENUM('PEMBELIAN', 'PERBAIKAN', 'BARANG_MEDIS', 'NON_MEDIS', 'LAIN_LAIN') NOT NULL,
    `status` VARCHAR(191) NOT NULL,
    `user_input` VARCHAR(191) NOT NULL,
    `user_proses` VARCHAR(191) NOT NULL,
    `kode_cabang` VARCHAR(191) NOT NULL,
    `petugasId` VARCHAR(191) NOT NULL,
    `kode_barang` VARCHAR(191) NOT NULL,
    `nama_barang` VARCHAR(191) NOT NULL,
    `satuan` VARCHAR(191) NOT NULL,
    `jml_minta` INTEGER NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    INDEX `PengajuanBarang_kode_cabang_idx`(`kode_cabang`),
    INDEX `PengajuanBarang_petugasId_idx`(`petugasId`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `PengeluaranBarang` (
    `no_trans_keluar` VARCHAR(191) NOT NULL,
    `tgl_keluar` DATETIME(3) NOT NULL,
    `user_input` VARCHAR(191) NOT NULL,
    `user_proses` VARCHAR(191) NOT NULL,
    `kode_pengajuan` VARCHAR(191) NOT NULL,
    `kode_barang` VARCHAR(191) NOT NULL,
    `nama_barang` VARCHAR(191) NOT NULL,
    `no_lot` VARCHAR(191) NULL,
    `tgl_expired` DATETIME(3) NULL,
    `status` VARCHAR(191) NULL,
    `qty_keluar` INTEGER NOT NULL,
    `satuan` VARCHAR(191) NOT NULL,
    `keterangan` VARCHAR(191) NULL,
    `no_trans_stok` VARCHAR(191) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `PengeluaranBarang_no_trans_stok_key`(`no_trans_stok`),
    INDEX `PengeluaranBarang_kode_pengajuan_idx`(`kode_pengajuan`),
    INDEX `PengeluaranBarang_kode_barang_idx`(`kode_barang`),
    PRIMARY KEY (`no_trans_keluar`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `OpnameBarang` (
    `no_opname` VARCHAR(191) NOT NULL,
    `tgl_opname` DATETIME(3) NOT NULL,
    `status` VARCHAR(191) NOT NULL,
    `petugasId` VARCHAR(191) NOT NULL,
    `user_input` VARCHAR(191) NOT NULL,
    `user_proses` VARCHAR(191) NULL,
    `kode_barang` VARCHAR(191) NOT NULL,
    `nama_barang` VARCHAR(191) NOT NULL,
    `qty_sistem` INTEGER NOT NULL,
    `qty_fisik` INTEGER NOT NULL,
    `selisih` INTEGER NOT NULL,
    `satuan` VARCHAR(191) NOT NULL,
    `keterangan` VARCHAR(191) NULL,
    `lokasi` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    PRIMARY KEY (`no_opname`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `DokumentasiBarang` (
    `kode` VARCHAR(191) NOT NULL,
    `uri_text` TEXT NOT NULL,
    `kode_pengajuan` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `DokumentasiBarang_kode_pengajuan_key`(`kode_pengajuan`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `PurchaseOrder` (
    `no_po` VARCHAR(191) NOT NULL,
    `tgl_po` DATETIME(3) NOT NULL,
    `status_po` INTEGER NOT NULL,
    `total_po` INTEGER NOT NULL,
    `app_po` VARCHAR(191) NOT NULL,
    `kode_supplier` VARCHAR(191) NOT NULL,
    `user_input` VARCHAR(191) NOT NULL,
    `kode_barang` VARCHAR(191) NOT NULL,
    `kode_anggaran` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `PurchaseOrder_no_po_deleted_at_key`(`no_po`, `deleted_at`),
    PRIMARY KEY (`no_po`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `PurchaseOrderDetail` (
    `no_po` VARCHAR(191) NOT NULL,
    `kode_barang` VARCHAR(191) NOT NULL,
    `qty_po` INTEGER NOT NULL,
    `harga_po` INTEGER NOT NULL,
    `subtotal_po` INTEGER NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`no_po`, `kode_barang`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Stok` (
    `no_trans_stok` VARCHAR(191) NOT NULL,
    `tgl_proses` DATETIME(3) NOT NULL,
    `proses` INTEGER NOT NULL,
    `kode_barang` VARCHAR(191) NOT NULL,
    `qty_in` INTEGER NOT NULL,
    `qty_out` INTEGER NOT NULL,
    `harga` INTEGER NOT NULL,
    `keterangan` VARCHAR(191) NOT NULL,
    `aktif` INTEGER NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `Stok_no_trans_stok_deleted_at_key`(`no_trans_stok`, `deleted_at`),
    PRIMARY KEY (`no_trans_stok`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `QcBarangMasuk` (
    `no_trans_qc` VARCHAR(191) NOT NULL,
    `tgl_qc` DATETIME(3) NOT NULL,
    `tgl_beli` DATETIME(3) NOT NULL,
    `status_qc` INTEGER NOT NULL,
    `no_faktur` VARCHAR(191) NOT NULL,
    `no_po` VARCHAR(191) NOT NULL,
    `kode_supplier` VARCHAR(191) NOT NULL,
    `user_proses` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `QcBarangMasuk_no_trans_qc_deleted_at_key`(`no_trans_qc`, `deleted_at`),
    PRIMARY KEY (`no_trans_qc`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `qc_detail_lot` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `no_trans_qc` VARCHAR(191) NOT NULL,
    `kode_barang` VARCHAR(191) NOT NULL,
    `no_lot` VARCHAR(191) NOT NULL,
    `jenis_barang` VARCHAR(191) NOT NULL,
    `qty_terima` INTEGER NOT NULL,
    `harga` INTEGER NOT NULL,
    `subtotal_harga` INTEGER NOT NULL,
    `tgl_exp_date` DATETIME(3) NULL,
    `suhu` INTEGER NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `qc_detail_lot_no_trans_qc_kode_barang_key`(`no_trans_qc`, `kode_barang`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `SO` (
    `no_trans_so` VARCHAR(191) NOT NULL,
    `tgl_so` DATETIME(3) NOT NULL,
    `kode_barang` VARCHAR(191) NOT NULL,
    `qty_so` INTEGER NOT NULL,
    `harga_so` INTEGER NOT NULL,
    `no_trans_qc` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `SO_no_trans_qc_key`(`no_trans_qc`),
    UNIQUE INDEX `SO_no_trans_so_deleted_at_key`(`no_trans_so`, `deleted_at`),
    PRIMARY KEY (`no_trans_so`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ReturnSupplier` (
    `no_trans_retur` VARCHAR(191) NOT NULL,
    `tgl_retur` DATETIME(3) NOT NULL,
    `kode_supplier` VARCHAR(191) NOT NULL,
    `jml_retur` INTEGER NOT NULL,
    `satuan` VARCHAR(191) NOT NULL,
    `jenis_retur` VARCHAR(191) NOT NULL,
    `total_retur` INTEGER NOT NULL,
    `user_input` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `ReturnSupplier_no_trans_retur_deleted_at_key`(`no_trans_retur`, `deleted_at`),
    PRIMARY KEY (`no_trans_retur`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ReturnSupplierDetail` (
    `no_trans_retur` VARCHAR(191) NOT NULL,
    `kode_barang` VARCHAR(191) NOT NULL,
    `qty_retur` INTEGER NOT NULL,
    `harga_retur` INTEGER NOT NULL,
    `subtotal_retur` INTEGER NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    PRIMARY KEY (`no_trans_retur`, `kode_barang`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `PinjamBarang` (
    `kode` VARCHAR(191) NOT NULL,
    `kode_barang` VARCHAR(191) NOT NULL,
    `kode_petugas` VARCHAR(191) NOT NULL,
    `jumlah_pinjam` INTEGER NOT NULL,
    `bagian` VARCHAR(191) NOT NULL,
    `tanggal_pinjam` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `keterangan` VARCHAR(191) NULL,
    `diserahkan_ke` VARCHAR(191) NOT NULL,
    `status` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ReturPinjam` (
    `kode` VARCHAR(191) NOT NULL,
    `kode_pinjam` VARCHAR(191) NOT NULL,
    `kode_petugas` VARCHAR(191) NOT NULL,
    `kode_barang` VARCHAR(191) NOT NULL,
    `kode_bagian_petugas` VARCHAR(191) NULL,
    `jumlah_retur` INTEGER NOT NULL,
    `tanggal_retur` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `kondisi_barang` VARCHAR(191) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,
    `returnSupplierNo_trans_retur` VARCHAR(191) NULL,

    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `AsalDarah` (
    `kode` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `alamat_1` VARCHAR(191) NOT NULL,
    `alamat_2` VARCHAR(191) NULL,
    `kode_pos` VARCHAR(191) NOT NULL,
    `no_telp` VARCHAR(191) NOT NULL,
    `nama_sponsor` VARCHAR(191) NULL,
    `no_telp_sponsor` VARCHAR(191) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `AsalDarah_nama_deleted_at_key`(`nama`, `deleted_at`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Diagnosa` (
    `kode` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `Diagnosa_nama_deleted_at_key`(`nama`, `deleted_at`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `KelompokRumahSakit` (
    `kode` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `KelompokRumahSakit_nama_deleted_at_key`(`nama`, `deleted_at`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `TujuanDarah` (
    `kode` VARCHAR(191) NOT NULL,
    `kode_kelompok` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `TujuanDarah_nama_deleted_at_key`(`nama`, `deleted_at`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `BagianRumahSakit` (
    `kode` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `BagianRumahSakit_nama_deleted_at_key`(`nama`, `deleted_at`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `KelasTujuanDarah` (
    `kode` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `KelasTujuanDarah_nama_deleted_at_key`(`nama`, `deleted_at`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `JenisDarah` (
    `kode` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `nama_pendek` VARCHAR(191) NOT NULL,
    `umur_darah` INTEGER NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `JenisDarah_nama_nama_pendek_deleted_at_key`(`nama`, `nama_pendek`, `deleted_at`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `BankDarah` (
    `kode` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `alamat` VARCHAR(191) NOT NULL,
    `jenis` ENUM('Pemerintah', 'Swasta') NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `BankDarah_nama_deleted_at_key`(`nama`, `deleted_at`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `MetodeSerologi` (
    `kode` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `MetodeSerologi_nama_deleted_at_key`(`nama`, `deleted_at`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ReagenSerologi` (
    `kode` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `ReagenSerologi_nama_deleted_at_key`(`nama`, `deleted_at`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `JenisBiaya` (
    `kode` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `JenisBiaya_nama_deleted_at_key`(`nama`, `deleted_at`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `KelompokBiaya` (
    `kode` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `KelompokBiaya_nama_deleted_at_key`(`nama`, `deleted_at`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ServiceCost` (
    `kode` VARCHAR(191) NOT NULL,
    `jenis` ENUM('Pemerintah', 'Swasta') NOT NULL,
    `biaya` INTEGER NOT NULL,
    `kode_jenis_biaya` VARCHAR(191) NOT NULL,
    `kode_kelompok_biaya` VARCHAR(191) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `MobilUnit` (
    `kode` VARCHAR(191) NOT NULL,
    `merk_mobil` VARCHAR(191) NOT NULL,
    `no_polisi` VARCHAR(191) NOT NULL,
    `tahun_produksi` INTEGER NOT NULL,
    `tahun_beli` INTEGER NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `MobilUnit_no_polisi_key`(`no_polisi`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `BiayaCrossTest` (
    `kode` VARCHAR(191) NOT NULL,
    `harga` INTEGER NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `PasienPolisitemi` (
    `kode` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(191) NOT NULL,
    `alamat` VARCHAR(191) NOT NULL,
    `kode_pos` VARCHAR(191) NOT NULL,
    `tanggal_lahir` DATETIME(3) NOT NULL,
    `jenis_kelamin` ENUM('Pria', 'Wanita') NOT NULL,
    `agama` ENUM('Islam', 'Kristen', 'Katholik', 'Hindu', 'Buddha', 'Konghucu') NOT NULL,
    `no_telp` VARCHAR(191) NOT NULL,
    `no_ktp` VARCHAR(191) NOT NULL,
    `golongan_darah` ENUM('A', 'B', 'AB', 'O') NOT NULL,
    `rhesus` ENUM('+', '-') NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    UNIQUE INDEX `PasienPolisitemi_nama_no_ktp_deleted_at_key`(`nama`, `no_ktp`, `deleted_at`),
    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `GeneralLeadge` (
    `kode` VARCHAR(191) NOT NULL,
    `no_dokumen` VARCHAR(191) NOT NULL,
    `program_kerja` VARCHAR(191) NOT NULL,
    `referensi` VARCHAR(191) NOT NULL,
    `coa_transaksi` VARCHAR(191) NULL,
    `nominal_debit` VARCHAR(191) NOT NULL,
    `nominal_kredit` VARCHAR(191) NOT NULL,
    `keterangan` VARCHAR(191) NOT NULL,
    `saldo_awal` VARCHAR(191) NOT NULL,
    `dibayarkan_ke` VARCHAR(191) NOT NULL,
    `rekening_kas` VARCHAR(191) NOT NULL,
    `kode_transaksi` VARCHAR(191) NOT NULL,
    `nominal_rp` VARCHAR(191) NOT NULL,
    `lawan_transaksi` VARCHAR(191) NOT NULL,
    `terima_Dari` VARCHAR(191) NOT NULL,
    `bs` VARCHAR(191) NOT NULL,
    `pl` VARCHAR(191) NOT NULL,
    `inventory` VARCHAR(191) NOT NULL,
    `hutang` VARCHAR(191) NOT NULL,
    `piutang` VARCHAR(191) NOT NULL,
    `tgl` DATETIME(3) NOT NULL,
    `kode_program` VARCHAR(191) NULL,
    `nama_akun` VARCHAR(191) NULL,
    `kode_penyesuaian` VARCHAR(191) NULL,
    `trialBalanceId` VARCHAR(191) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,
    `deleted_at` DATETIME(3) NULL,

    PRIMARY KEY (`kode`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `_CoaProgramKerja` (
    `A` VARCHAR(191) NOT NULL,
    `B` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `_CoaProgramKerja_AB_unique`(`A`, `B`),
    INDEX `_CoaProgramKerja_B_index`(`B`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `reg_periksa` ADD CONSTRAINT `reg_periksa_no_rkm_medis_fkey` FOREIGN KEY (`no_rkm_medis`) REFERENCES `pasien`(`no_rkm_medis`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pendaftaran_mcu` ADD CONSTRAINT `pendaftaran_mcu_no_rkm_medis_fkey` FOREIGN KEY (`no_rkm_medis`) REFERENCES `pasien`(`no_rkm_medis`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Kecamatan` ADD CONSTRAINT `Kecamatan_kode_wilayah_fkey` FOREIGN KEY (`kode_wilayah`) REFERENCES `Wilayah`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Donor` ADD CONSTRAINT `Donor_kode_kewarganegaraan_fkey` FOREIGN KEY (`kode_kewarganegaraan`) REFERENCES `Kewarganegaraan`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Donor` ADD CONSTRAINT `Donor_kode_wilayah_fkey` FOREIGN KEY (`kode_wilayah`) REFERENCES `Wilayah`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Donor` ADD CONSTRAINT `Donor_kode_kecamatan_fkey` FOREIGN KEY (`kode_kecamatan`) REFERENCES `Kecamatan`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Donor` ADD CONSTRAINT `Donor_kode_pekerjaan_fkey` FOREIGN KEY (`kode_pekerjaan`) REFERENCES `Pekerjaan`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `TrialBalance` ADD CONSTRAINT `TrialBalance_coaId_fkey` FOREIGN KEY (`coaId`) REFERENCES `Coa`(`kd_coa`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `KasKeluar` ADD CONSTRAINT `KasKeluar_kode_program_fkey` FOREIGN KEY (`kode_program`) REFERENCES `ProgramKerja`(`kode`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `KasKeluar` ADD CONSTRAINT `KasKeluar_nama_akun_fkey` FOREIGN KEY (`nama_akun`) REFERENCES `Coa`(`nama_akun`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `KasMasuk` ADD CONSTRAINT `KasMasuk_kode_program_fkey` FOREIGN KEY (`kode_program`) REFERENCES `ProgramKerja`(`kode`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `KasMasuk` ADD CONSTRAINT `KasMasuk_nama_akun_fkey` FOREIGN KEY (`nama_akun`) REFERENCES `Coa`(`nama_akun`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Penyesuaian` ADD CONSTRAINT `Penyesuaian_kode_program_fkey` FOREIGN KEY (`kode_program`) REFERENCES `ProgramKerja`(`kode`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Penyesuaian` ADD CONSTRAINT `Penyesuaian_nama_akun_fkey` FOREIGN KEY (`nama_akun`) REFERENCES `Coa`(`nama_akun`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Petugas` ADD CONSTRAINT `Petugas_kode_cabang_fkey` FOREIGN KEY (`kode_cabang`) REFERENCES `Cabang`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Petugas` ADD CONSTRAINT `Petugas_kode_jabatan_fkey` FOREIGN KEY (`kode_jabatan`) REFERENCES `Jabatan`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Petugas` ADD CONSTRAINT `Petugas_kode_bagian_fkey` FOREIGN KEY (`kode_bagian`) REFERENCES `BagianPetugas`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Petugas` ADD CONSTRAINT `Petugas_kode_kerja_fkey` FOREIGN KEY (`kode_kerja`) REFERENCES `ProgramKerja`(`kode`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `LogDonor` ADD CONSTRAINT `LogDonor_kode_cabang_fkey` FOREIGN KEY (`kode_cabang`) REFERENCES `Cabang`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `LogDonor` ADD CONSTRAINT `LogDonor_kode_donor_fkey` FOREIGN KEY (`kode_donor`) REFERENCES `Donor`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `LogDonor` ADD CONSTRAINT `LogDonor_kode_petugas_registrasi_fkey` FOREIGN KEY (`kode_petugas_registrasi`) REFERENCES `Petugas`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PemeriksaanDokter` ADD CONSTRAINT `PemeriksaanDokter_kode_log_donor_fkey` FOREIGN KEY (`kode_log_donor`) REFERENCES `LogDonor`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PemeriksaanDokter` ADD CONSTRAINT `PemeriksaanDokter_kode_dokter_fkey` FOREIGN KEY (`kode_dokter`) REFERENCES `Petugas`(`kode`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PemeriksaanDokter` ADD CONSTRAINT `PemeriksaanDokter_kode_donor_fkey` FOREIGN KEY (`kode_donor`) REFERENCES `Donor`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PemeriksaanHB` ADD CONSTRAINT `PemeriksaanHB_kode_log_donor_fkey` FOREIGN KEY (`kode_log_donor`) REFERENCES `LogDonor`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PemeriksaanHB` ADD CONSTRAINT `PemeriksaanHB_kode_dokter_fkey` FOREIGN KEY (`kode_dokter`) REFERENCES `Petugas`(`kode`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PemeriksaanHB` ADD CONSTRAINT `PemeriksaanHB_kode_donor_fkey` FOREIGN KEY (`kode_donor`) REFERENCES `Donor`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PemeriksaanKonseling` ADD CONSTRAINT `PemeriksaanKonseling_kode_log_donor_fkey` FOREIGN KEY (`kode_log_donor`) REFERENCES `LogDonor`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PemeriksaanKonseling` ADD CONSTRAINT `PemeriksaanKonseling_kode_konselor_fkey` FOREIGN KEY (`kode_konselor`) REFERENCES `Petugas`(`kode`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PemeriksaanKonseling` ADD CONSTRAINT `PemeriksaanKonseling_kode_donor_fkey` FOREIGN KEY (`kode_donor`) REFERENCES `Donor`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Aftap` ADD CONSTRAINT `Aftap_kode_log_donor_fkey` FOREIGN KEY (`kode_log_donor`) REFERENCES `LogDonor`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Aftap` ADD CONSTRAINT `Aftap_kode_dokter_fkey` FOREIGN KEY (`kode_dokter`) REFERENCES `Petugas`(`kode`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Aftap` ADD CONSTRAINT `Aftap_kode_donor_fkey` FOREIGN KEY (`kode_donor`) REFERENCES `Donor`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Aftap` ADD CONSTRAINT `Aftap_kode_asal_darah_fkey` FOREIGN KEY (`kode_asal_darah`) REFERENCES `AsalDarah`(`kode`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ProduksiKantongDarah` ADD CONSTRAINT `ProduksiKantongDarah_kode_kantong_darah_fkey` FOREIGN KEY (`kode_kantong_darah`) REFERENCES `KantongDarah`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `KantongDarahHasilProduksi` ADD CONSTRAINT `KantongDarahHasilProduksi_kode_kantong_darah_fkey` FOREIGN KEY (`kode_kantong_darah`) REFERENCES `KantongDarah`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `KantongDarahHasilProduksi` ADD CONSTRAINT `KantongDarahHasilProduksi_kode_log_donor_fkey` FOREIGN KEY (`kode_log_donor`) REFERENCES `LogDonor`(`kode`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `KantongDarahHasilProduksi` ADD CONSTRAINT `KantongDarahHasilProduksi_kode_produksi_kantong_darah_fkey` FOREIGN KEY (`kode_produksi_kantong_darah`) REFERENCES `ProduksiKantongDarah`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `KantongDarah` ADD CONSTRAINT `KantongDarah_kode_cabang_fkey` FOREIGN KEY (`kode_cabang`) REFERENCES `Cabang`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `LogDonorPetugas` ADD CONSTRAINT `LogDonorPetugas_kode_log_donor_fkey` FOREIGN KEY (`kode_log_donor`) REFERENCES `LogDonor`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `LogDonorPetugas` ADD CONSTRAINT `LogDonorPetugas_kode_petugas_fkey` FOREIGN KEY (`kode_petugas`) REFERENCES `Petugas`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `HakAksesPetugas` ADD CONSTRAINT `HakAksesPetugas_kode_petugas_fkey` FOREIGN KEY (`kode_petugas`) REFERENCES `Petugas`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `HakAksesPetugas` ADD CONSTRAINT `HakAksesPetugas_kode_hak_akses_fkey` FOREIGN KEY (`kode_hak_akses`) REFERENCES `HakAkses`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Barang` ADD CONSTRAINT `Barang_kode_cabang_fkey` FOREIGN KEY (`kode_cabang`) REFERENCES `Cabang`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PemakaianBarang` ADD CONSTRAINT `PemakaianBarang_kode_pengajuan_fkey` FOREIGN KEY (`kode_pengajuan`) REFERENCES `PengajuanBarang`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PemakaianBarang` ADD CONSTRAINT `PemakaianBarang_kode_barang_fkey` FOREIGN KEY (`kode_barang`) REFERENCES `Barang`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PermintaanSupplier` ADD CONSTRAINT `PermintaanSupplier_kode_supplier_fkey` FOREIGN KEY (`kode_supplier`) REFERENCES `Supplier`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PermintaanSupplier` ADD CONSTRAINT `PermintaanSupplier_kode_barang_fkey` FOREIGN KEY (`kode_barang`) REFERENCES `Barang`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PengajuanSupplier` ADD CONSTRAINT `PengajuanSupplier_kode_supplier_fkey` FOREIGN KEY (`kode_supplier`) REFERENCES `Supplier`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Dokumentasi` ADD CONSTRAINT `Dokumentasi_kode_pengajuan_fkey` FOREIGN KEY (`kode_pengajuan`) REFERENCES `PengajuanSupplier`(`kode`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PengajuanBarang` ADD CONSTRAINT `PengajuanBarang_kode_cabang_fkey` FOREIGN KEY (`kode_cabang`) REFERENCES `Cabang`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PengajuanBarang` ADD CONSTRAINT `PengajuanBarang_petugasId_fkey` FOREIGN KEY (`petugasId`) REFERENCES `Petugas`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PengajuanBarang` ADD CONSTRAINT `PengajuanBarang_kode_barang_fkey` FOREIGN KEY (`kode_barang`) REFERENCES `Barang`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PengeluaranBarang` ADD CONSTRAINT `PengeluaranBarang_kode_pengajuan_fkey` FOREIGN KEY (`kode_pengajuan`) REFERENCES `PengajuanBarang`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PengeluaranBarang` ADD CONSTRAINT `PengeluaranBarang_kode_barang_fkey` FOREIGN KEY (`kode_barang`) REFERENCES `Barang`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PengeluaranBarang` ADD CONSTRAINT `PengeluaranBarang_no_trans_stok_fkey` FOREIGN KEY (`no_trans_stok`) REFERENCES `Stok`(`no_trans_stok`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `OpnameBarang` ADD CONSTRAINT `OpnameBarang_petugasId_fkey` FOREIGN KEY (`petugasId`) REFERENCES `Petugas`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `OpnameBarang` ADD CONSTRAINT `OpnameBarang_kode_barang_fkey` FOREIGN KEY (`kode_barang`) REFERENCES `Barang`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `DokumentasiBarang` ADD CONSTRAINT `DokumentasiBarang_kode_pengajuan_fkey` FOREIGN KEY (`kode_pengajuan`) REFERENCES `PengajuanBarang`(`kode`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PurchaseOrder` ADD CONSTRAINT `PurchaseOrder_kode_supplier_fkey` FOREIGN KEY (`kode_supplier`) REFERENCES `Supplier`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PurchaseOrder` ADD CONSTRAINT `PurchaseOrder_kode_barang_fkey` FOREIGN KEY (`kode_barang`) REFERENCES `Barang`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PurchaseOrder` ADD CONSTRAINT `PurchaseOrder_kode_anggaran_fkey` FOREIGN KEY (`kode_anggaran`) REFERENCES `Anggaran`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PurchaseOrderDetail` ADD CONSTRAINT `PurchaseOrderDetail_no_po_fkey` FOREIGN KEY (`no_po`) REFERENCES `PurchaseOrder`(`no_po`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PurchaseOrderDetail` ADD CONSTRAINT `PurchaseOrderDetail_kode_barang_fkey` FOREIGN KEY (`kode_barang`) REFERENCES `Barang`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Stok` ADD CONSTRAINT `Stok_kode_barang_fkey` FOREIGN KEY (`kode_barang`) REFERENCES `Barang`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `QcBarangMasuk` ADD CONSTRAINT `QcBarangMasuk_no_po_fkey` FOREIGN KEY (`no_po`) REFERENCES `PurchaseOrder`(`no_po`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `QcBarangMasuk` ADD CONSTRAINT `QcBarangMasuk_kode_supplier_fkey` FOREIGN KEY (`kode_supplier`) REFERENCES `Supplier`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `qc_detail_lot` ADD CONSTRAINT `qc_detail_lot_no_trans_qc_fkey` FOREIGN KEY (`no_trans_qc`) REFERENCES `QcBarangMasuk`(`no_trans_qc`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `qc_detail_lot` ADD CONSTRAINT `qc_detail_lot_kode_barang_fkey` FOREIGN KEY (`kode_barang`) REFERENCES `Barang`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `SO` ADD CONSTRAINT `SO_kode_barang_fkey` FOREIGN KEY (`kode_barang`) REFERENCES `Barang`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `SO` ADD CONSTRAINT `SO_no_trans_qc_fkey` FOREIGN KEY (`no_trans_qc`) REFERENCES `QcBarangMasuk`(`no_trans_qc`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ReturnSupplier` ADD CONSTRAINT `ReturnSupplier_kode_supplier_fkey` FOREIGN KEY (`kode_supplier`) REFERENCES `Supplier`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ReturnSupplierDetail` ADD CONSTRAINT `ReturnSupplierDetail_no_trans_retur_fkey` FOREIGN KEY (`no_trans_retur`) REFERENCES `ReturnSupplier`(`no_trans_retur`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ReturnSupplierDetail` ADD CONSTRAINT `ReturnSupplierDetail_kode_barang_fkey` FOREIGN KEY (`kode_barang`) REFERENCES `Barang`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PinjamBarang` ADD CONSTRAINT `PinjamBarang_kode_barang_fkey` FOREIGN KEY (`kode_barang`) REFERENCES `Barang`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PinjamBarang` ADD CONSTRAINT `PinjamBarang_kode_petugas_fkey` FOREIGN KEY (`kode_petugas`) REFERENCES `Petugas`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `PinjamBarang` ADD CONSTRAINT `PinjamBarang_bagian_fkey` FOREIGN KEY (`bagian`) REFERENCES `BagianPetugas`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ReturPinjam` ADD CONSTRAINT `ReturPinjam_kode_bagian_petugas_fkey` FOREIGN KEY (`kode_bagian_petugas`) REFERENCES `BagianPetugas`(`kode`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ReturPinjam` ADD CONSTRAINT `ReturPinjam_kode_pinjam_fkey` FOREIGN KEY (`kode_pinjam`) REFERENCES `PinjamBarang`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ReturPinjam` ADD CONSTRAINT `ReturPinjam_kode_petugas_fkey` FOREIGN KEY (`kode_petugas`) REFERENCES `Petugas`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ReturPinjam` ADD CONSTRAINT `ReturPinjam_kode_barang_fkey` FOREIGN KEY (`kode_barang`) REFERENCES `Barang`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ReturPinjam` ADD CONSTRAINT `ReturPinjam_returnSupplierNo_trans_retur_fkey` FOREIGN KEY (`returnSupplierNo_trans_retur`) REFERENCES `ReturnSupplier`(`no_trans_retur`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `TujuanDarah` ADD CONSTRAINT `TujuanDarah_kode_kelompok_fkey` FOREIGN KEY (`kode_kelompok`) REFERENCES `KelompokRumahSakit`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ServiceCost` ADD CONSTRAINT `ServiceCost_kode_jenis_biaya_fkey` FOREIGN KEY (`kode_jenis_biaya`) REFERENCES `JenisBiaya`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ServiceCost` ADD CONSTRAINT `ServiceCost_kode_kelompok_biaya_fkey` FOREIGN KEY (`kode_kelompok_biaya`) REFERENCES `KelompokBiaya`(`kode`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `GeneralLeadge` ADD CONSTRAINT `GeneralLeadge_kode_program_fkey` FOREIGN KEY (`kode_program`) REFERENCES `ProgramKerja`(`kode`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `GeneralLeadge` ADD CONSTRAINT `GeneralLeadge_coa_transaksi_fkey` FOREIGN KEY (`coa_transaksi`) REFERENCES `Coa`(`kd_coa`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `GeneralLeadge` ADD CONSTRAINT `GeneralLeadge_kode_penyesuaian_fkey` FOREIGN KEY (`kode_penyesuaian`) REFERENCES `Penyesuaian`(`kode`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `GeneralLeadge` ADD CONSTRAINT `GeneralLeadge_trialBalanceId_fkey` FOREIGN KEY (`trialBalanceId`) REFERENCES `TrialBalance`(`kode`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_CoaProgramKerja` ADD CONSTRAINT `_CoaProgramKerja_A_fkey` FOREIGN KEY (`A`) REFERENCES `Coa`(`kd_coa`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_CoaProgramKerja` ADD CONSTRAINT `_CoaProgramKerja_B_fkey` FOREIGN KEY (`B`) REFERENCES `ProgramKerja`(`kode`) ON DELETE CASCADE ON UPDATE CASCADE;
