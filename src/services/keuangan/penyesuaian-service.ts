import {
  PenyesuaianCreateDTO,
  PenyesuaianUpdateDTO
} from '@/models/http/keuangan/penyesuaian-model';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class PenyesuaianService {
  // 🔹 Ambil semua data
  async getAll() {
    return prisma.penyesuaian.findMany({
      orderBy: { created_at: 'desc' }
    });
  }

  // 🔹 Ambil satu data
  async getByKode(kode: string) {
    return prisma.penyesuaian.findUnique({ where: { kode } });
  }

  // 🔹 Tambah data baru
  async create(payload: PenyesuaianCreateDTO) {
    return await prisma.$transaction(async (tx) => {
      if (!payload.transaksi_coa) {
        throw new Error('transaksi_coa wajib diisi (kd_coa)');
      }

      const coa = await tx.coa.findUnique({
        where: { kd_coa: payload.transaksi_coa }
      });
      if (!coa) throw new Error(`COA dengan kode akun "${payload.transaksi_coa}" tidak ditemukan`);

      // ✅ Validasi kode_program jika ada
      if (payload.kode_program) {
        const program = await tx.programKerja.findUnique({
          where: { kode: payload.kode_program }
        });
        if (!program) {
          throw new Error(`Program dengan kode "${payload.kode_program}" tidak ditemukan`);
        }
      }

      const tglPenyesuaian = payload.tgl ? new Date(payload.tgl) : new Date();

      // 1️⃣ Simpan ke Penyesuaian
      const penyesuaian = await tx.penyesuaian.create({
        data: {
          kode: payload.kode,
          dokumen: payload.dokumen,
          program_kerja: payload.program_kerja,
          ref_bayar: payload.ref_bayar ?? '',
          transaksi_coa: coa.kd_coa,
          nominal_debit: payload.nominal_debit,
          nominal_kredit: payload.nominal_kredit,
          keterangan: payload.keterangan,
          jenis_saldo: payload.jenis_saldo,
          tgl: tglPenyesuaian,
          kode_program: payload.kode_program ? payload.kode_program : null,
          nama_akun: coa.nama_akun
        }
      });

      // 2️⃣ Simpan ke GeneralLeadge (FK ke Coa.nama_akun)
      await tx.generalLeadge.create({
        data: {
          kode: penyesuaian.kode,
          no_dokumen: penyesuaian.dokumen ?? '',
          program_kerja: penyesuaian.program_kerja ?? '',
          referensi: penyesuaian.ref_bayar ?? '',
          coa_transaksi: coa.kd_coa, // FK ke Coa.nama_akun
          nominal_debit: String(penyesuaian.nominal_debit || '0'),
          nominal_kredit: String(penyesuaian.nominal_kredit || '0'),
          keterangan: penyesuaian.keterangan ?? '',
          saldo_awal: penyesuaian.jenis_saldo === 'SaldoAwal' ? 'Ya' : 'Tidak',
          nama_akun: coa.nama_akun,
          tgl: tglPenyesuaian,
          kode_penyesuaian: penyesuaian.kode,
          rekening_kas: '',
          kode_transaksi: penyesuaian.kode,
          nominal_rp: String(penyesuaian.nominal_debit || '0'),
          lawan_transaksi: '',
          kode_program: penyesuaian.kode_program ? penyesuaian.kode_program : null,
          dibayarkan_ke: '',
          terima_Dari: '',
          bs: String(penyesuaian.nominal_debit || '0'),
          pl: String(penyesuaian.nominal_debit || '0'),
          inventory: '',
          hutang: '',
          piutang: ''
        }
      });

      // 3️⃣ Simpan / update TrialBalance
      const saDebet =
        penyesuaian.jenis_saldo === 'SaldoAwal' ? parseFloat(penyesuaian.nominal_debit || '0') : 0;
      const saKredit =
        penyesuaian.jenis_saldo === 'SaldoAwal' ? parseFloat(penyesuaian.nominal_kredit || '0') : 0;
      const debet =
        penyesuaian.jenis_saldo !== 'SaldoAwal' ? parseFloat(penyesuaian.nominal_debit || '0') : 0;
      const kredit =
        penyesuaian.jenis_saldo !== 'SaldoAwal' ? parseFloat(penyesuaian.nominal_kredit || '0') : 0;

      await tx.trialBalance.upsert({
        where: { coaId: coa.kd_coa },
        create: {
          kode: penyesuaian.kode,
          coaId: coa.kd_coa,
          nama_akun: coa.nama_akun,
          saDebet,
          saKredit,
          debet,
          kredit,
          kategori1: coa.kategori_1,
          kategori2: coa.kategori_2,
          pos_saldo: coa.possaldo,
          pos_laporan: coa.poslaporan
        },
        update: {
          // increment sesuai jenis saldo
          saDebet: saDebet > 0 ? saDebet : undefined,
          saKredit: saKredit > 0 ? saKredit : undefined,
          debet: { increment: debet },
          kredit: { increment: kredit },
          updated_at: new Date()
        }
      });

      return penyesuaian;
    });
  }

  // 🔹 Update data
  async update(kode: string, payload: PenyesuaianUpdateDTO) {
    return await prisma.$transaction(async (tx) => {
      const tglPenyesuaian = payload.tgl ? new Date(payload.tgl) : new Date();

      // 1️⃣ Update Penyesuaian
      const updated = await tx.penyesuaian.update({
        where: { kode },
        data: { ...payload, tgl: tglPenyesuaian }
      });

      const coa = payload.transaksi_coa
        ? await tx.coa.findUnique({ where: { kd_coa: payload.transaksi_coa } })
        : await tx.coa.findUnique({ where: { kd_coa: updated.transaksi_coa } });

      if (!coa)
        throw new Error(
          `COA dengan kode akun "${payload.transaksi_coa ?? updated.transaksi_coa}" tidak ditemukan`
        );

      // 2️⃣ Update GeneralLeadge (pakai nama_akun agar FK valid)
      await tx.generalLeadge.updateMany({
        where: { kode: kode },
        data: {
          program_kerja: updated.program_kerja ?? '',
          referensi: updated.ref_bayar ?? '',
          coa_transaksi: coa.kd_coa, // FK valid
          nominal_debit: String(updated.nominal_debit || '0'),
          nominal_kredit: String(updated.nominal_kredit || '0'),
          keterangan: updated.keterangan ?? '',
          saldo_awal: updated.jenis_saldo === 'SaldoAwal' ? 'Ya' : 'Tidak',
          nama_akun: coa.nama_akun,
          nominal_rp: String(updated.nominal_debit || '0'),
          tgl: tglPenyesuaian
        }
      });

      // 3️⃣ Update TrialBalance berdasarkan coaId
      const saDebet =
        updated.jenis_saldo === 'SaldoAwal' ? parseFloat(updated.nominal_debit || '0') : 0;
      const saKredit =
        updated.jenis_saldo === 'SaldoAwal' ? parseFloat(updated.nominal_kredit || '0') : 0;
      const debet =
        updated.jenis_saldo !== 'SaldoAwal' ? parseFloat(updated.nominal_debit || '0') : 0;
      const kredit =
        updated.jenis_saldo !== 'SaldoAwal' ? parseFloat(updated.nominal_kredit || '0') : 0;

      await tx.trialBalance.upsert({
        where: { coaId: coa.kd_coa },
        create: {
          kode: coa.kd_coa,
          coaId: coa.kd_coa,
          nama_akun: coa.nama_akun,
          saDebet,
          saKredit,
          debet,
          kredit,
          kategori1: coa.kategori_1,
          kategori2: coa.kategori_2,
          pos_saldo: coa.possaldo,
          pos_laporan: coa.poslaporan
        },
        update: {
          saDebet,
          saKredit,
          debet,
          kredit,
          updated_at: new Date()
        }
      });

      return updated;
    });
  }

  // 🔹 Hapus data dari 3 tabel
  async delete(kode: string) {
    return await prisma.$transaction(async (tx) => {
      // Cari data Penyesuaian terlebih dahulu untuk mendapatkan coaId
      const penyesuaian = await tx.penyesuaian.findUnique({
        where: { kode },
        select: { transaksi_coa: true }
      });

      if (!penyesuaian) {
        throw new Error(`Data penyesuaian dengan kode "${kode}" tidak ditemukan`);
      }

      const coaId = penyesuaian.transaksi_coa;

      // 1️⃣ Hapus dari GeneralLeadge berdasarkan kode_penyesuaian
      await tx.generalLeadge.deleteMany({
        where: { kode_penyesuaian: kode }
      });

      // 2️⃣ Hapus dari TrialBalance berdasarkan coaId
      await tx.trialBalance.delete({
        where: { coaId: coaId }
      });

      // 3️⃣ Hapus dari Penyesuaian
      const deleted = await tx.penyesuaian.delete({
        where: { kode }
      });

      return {
        success: true,
        message: `Data penyesuaian "${kode}" berhasil dihapus dari 3 tabel`,
        data: deleted
      };
    });
  }
}

export const penyesuaianService = new PenyesuaianService();
