// services/kasmasuk-service.ts
import { PrismaClient } from "@prisma/client";
import { KasMasukCreateDTO, KasMasukUpdateDTO } from "@/models/http/keuangan/kas-masuk-model";
import { kasMasukRepository } from "@/repositories/keuangan/kas-masuk-repository";

const prisma = new PrismaClient();

export class KasMasukService {
  async getAll() {
    return kasMasukRepository.getAll();
  }

  async getByKode(kode: string) {
    return kasMasukRepository.getByKode(kode);
  }

  async create(payload: KasMasukCreateDTO) {
    return await prisma.$transaction(async (tx) => {
      // Validasi dasar
      if (!payload.kode) throw new Error("Field 'kode' wajib diisi.");
      if (!payload.nominal) throw new Error("Field 'nominal' wajib diisi.");

      // Validasi kode_program (FK ke programKerja)
      let kodeProgramValid: string | undefined = undefined;
      if (payload.kode_program) {
        const program = await tx.programKerja.findUnique({ 
          where: { kode: payload.kode_program } 
        });
        if (!program) {
          throw new Error(
            `Kode program "${payload.kode_program}" tidak valid.`
          );
        }
        kodeProgramValid = program.kode;
      }

      // Cari COA berdasarkan nama_akun atau kd_coa
      let coa: any | null = null;
      if (payload.nama_akun) {
        coa =
          (await tx.coa.findUnique({ where: { nama_akun: payload.nama_akun } })) ??
          (await tx.coa.findUnique({ where: { kd_coa: payload.nama_akun } }));
      }

      // Create Kas Masuk
      const kas = await kasMasukRepository.create(
        {
          kode: payload.kode,
          program_kerja: payload.program_kerja,
          dokumen: payload.dokumen,
          ref_an: payload.ref_an,
          rekning_kas: payload.rekning_kas,
          transaksi: payload.transaksi,
          nominal: payload.nominal,
          keterangan: payload.keterangan ?? "",
          tgl: payload.tgl ? new Date(payload.tgl) : new Date(),
          kode_program: kodeProgramValid,
          nama_akun: payload.nama_akun ?? "",
        },
        tx
      );

      // Simpan ke GeneralLeadge
      await tx.generalLeadge.create({
        data: {
          kode: kas.kode,
          no_dokumen: kas.dokumen ?? "",
          program_kerja: kas.program_kerja ?? "",
          referensi: kas.ref_an ?? "",
          coa_transaksi: coa?.kd_coa ?? null,
          nominal_debit: String(payload.nominal),
          nominal_kredit: "0",
          keterangan: kas.keterangan ?? "",
          saldo_awal: "Tidak",
          dibayarkan_ke: "",
          rekening_kas: kas.rekning_kas ?? "",
          kode_transaksi: kas.kode,
          nominal_rp: String(payload.nominal),
          lawan_transaksi: "",
          terima_Dari: "",
          bs: String(payload.nominal),
          pl: String(payload.nominal),
          inventory: "",
          hutang: "",
          piutang: "",
          tgl: kas.tgl ?? new Date(),
          nama_akun: coa?.nama_akun ?? kas.nama_akun ?? "",
        },
      });

      // Update/Upsert TrialBalance - PENTING: INCREMENT nominal, jangan replace!
      if (coa) {
        const nominalBaru = parseFloat(
          String(payload.nominal)
            .replace(/\./g, '')
            .replace(/,/g, '.')
        );

        // KAS MASUK SELALU DEBIT
        const existing = await tx.trialBalance.findFirst({
          where: { coaId: coa.kd_coa },
        });

        if (!existing) {
          // Buat entry baru
          await tx.trialBalance.create({
            data: {
              kode: kas.kode,
              coaId: coa.kd_coa,
              nama_akun: coa.nama_akun ?? kas.nama_akun,
              saDebet: 0,
              saKredit: 0,
              debet: nominalBaru, // Set nominal pertama kali
              kredit: 0,
              kategori1: coa.kategori_1,
              kategori2: coa.kategori_2,
              pos_saldo: coa.possaldo,
              pos_laporan: coa.poslaporan,
              created_at: new Date(),
              updated_at: new Date(),
            },
          });
        } else {
          // ✅ FIX: GUNAKAN INCREMENT untuk menambah nominal
          await tx.trialBalance.update({
            where: { coaId: coa.kd_coa },
            data: {
              kode: kas.kode,
              debet: {
                increment: nominalBaru, // ✅ TAMBAH ke saldo lama, bukan replace
              },
              updated_at: new Date(),
            },
          });
        }
      }

      return kas;
    });
  }

  async update(kode: string, payload: KasMasukUpdateDTO) {
    return await prisma.$transaction(async (tx) => {
      // Ambil KasMasuk yang ada
      const existing = await kasMasukRepository.getByKode(kode);
      if (!existing) throw new Error(`KasMasuk dengan kode ${kode} tidak ditemukan`);

      // Cari COA LAMA
      let oldCoa: any | null = null;
      if (existing.nama_akun) {
        oldCoa =
          (await tx.coa.findUnique({ where: { nama_akun: existing.nama_akun } })) ??
          (await tx.coa.findUnique({ where: { kd_coa: existing.nama_akun } }));
      }

      // Tentukan COA BARU
      let newCoa: any | null = null;
      if (payload.nama_akun) {
        newCoa =
          (await tx.coa.findUnique({ where: { nama_akun: payload.nama_akun } })) ??
          (await tx.coa.findUnique({ where: { kd_coa: payload.nama_akun } }));
        if (!newCoa) throw new Error(`COA dengan identifier "${payload.nama_akun}" tidak ditemukan`);
      } else {
        newCoa = oldCoa;
      }

      // ROLLBACK TrialBalance lama HANYA jika COA berubah
      if (oldCoa && newCoa && oldCoa.kd_coa !== newCoa.kd_coa) {
        const oldNominal = parseFloat(existing.nominal ?? "0");

        await tx.trialBalance.update({
          where: { coaId: oldCoa.kd_coa },
          data: {
            debet: { decrement: oldNominal }, // ✅ KURANGI dari saldo lama
            updated_at: new Date(),
          },
        });

        // Cek apakah masih ada transaksi lain
        const countOldCoa = await tx.generalLeadge.count({
          where: {
            coa_transaksi: oldCoa.kd_coa,
            kode_transaksi: { not: kode },
          },
        });

        if (countOldCoa === 0) {
          await tx.trialBalance.deleteMany({
            where: { coaId: oldCoa.kd_coa },
          });
        }
      }

      // Update KasMasuk
      const updated = await kasMasukRepository.update(kode, payload as any, tx);

      const finalNominal = payload.nominal ?? existing.nominal ?? "0";

      // Update GeneralLeadge
      await tx.generalLeadge.updateMany({
        where: { kode_transaksi: kode },
        data: {
          program_kerja: payload.program_kerja ?? existing.program_kerja ?? "",
          referensi: payload.ref_an ?? existing.ref_an ?? "",
          coa_transaksi: newCoa ? newCoa.kd_coa : null,
          nominal_debit: String(finalNominal),
          nominal_kredit: "0",
          rekening_kas: payload.rekning_kas ?? existing.rekning_kas ?? "",
          nominal_rp: String(finalNominal),
          bs: String(finalNominal),
          pl: String(finalNominal),
          keterangan: payload.keterangan ?? existing.keterangan ?? "",
          nama_akun: newCoa ? newCoa.nama_akun : (payload.nama_akun ?? existing.nama_akun ?? ""),
          tgl: payload.tgl ? new Date(payload.tgl as string) : existing.tgl ?? new Date(),
        },
      });

      // Update TrialBalance
      if (newCoa) {
        const oldNominal = parseFloat(existing.nominal ?? "0");
        const newNominal = parseFloat(String(finalNominal));

        if (oldCoa && oldCoa.kd_coa === newCoa.kd_coa) {
          // COA SAMA - Adjust dengan delta
          const delta = newNominal - oldNominal;

          await tx.trialBalance.update({
            where: { coaId: newCoa.kd_coa },
            data: {
              kode: updated.kode,
              nama_akun: newCoa.nama_akun,
              debet: { increment: delta }, // ✅ TAMBAH/KURANGI sesuai delta
              updated_at: new Date(),
            },
          });
        } else {
          // COA BERUBAH - Upsert
          await tx.trialBalance.upsert({
            where: { coaId: newCoa.kd_coa },
            create: {
              kode: updated.kode,
              coaId: newCoa.kd_coa,
              nama_akun: newCoa.nama_akun,
              saDebet: 0,
              saKredit: 0,
              debet: newNominal,
              kredit: 0,
              kategori1: newCoa.kategori_1,
              kategori2: newCoa.kategori_2,
              pos_saldo: newCoa.possaldo,
              pos_laporan: newCoa.poslaporan,
              created_at: new Date(),
              updated_at: new Date(),
            },
            update: {
              kode: updated.kode,
              nama_akun: newCoa.nama_akun,
              kategori1: newCoa.kategori_1,
              kategori2: newCoa.kategori_2,
              pos_saldo: newCoa.possaldo,
              pos_laporan: newCoa.poslaporan,
              debet: { increment: newNominal }, // ✅ INCREMENT, bukan SET
              updated_at: new Date(),
            },
          });
        }
      }

      // Hitung total
      const totalTrialBalance = await tx.trialBalance.aggregate({
        _sum: { debet: true, kredit: true },
      });

      const totalDebet = totalTrialBalance._sum.debet || 0;
      const totalKredit = totalTrialBalance._sum.kredit || 0;
      const saldoAkhir = totalDebet - totalKredit;

      return {
        data: updated,
        summary: {
          totalDebet,
          totalKredit,
          saldoAkhir,
          balanced: totalDebet === totalKredit,
        },
      };
    });
  }

  async delete(kode: string) {
    return await prisma.$transaction(async (tx) => {
      const oldKas = await tx.kasMasuk.findUnique({
        where: { kode },
        select: { nama_akun: true, nominal: true },
      });

      if (!oldKas) {
        throw new Error(`Data kasMasuk dengan kode ${kode} tidak ditemukan`);
      }

      if (!oldKas.nama_akun) {
        throw new Error(`Transaksi kasMasuk dengan kode ${kode} tidak memiliki nama_akun`);
      }

      // Cari COA untuk mendapat kd_coa
      const coa = await tx.coa.findUnique({
        where: { nama_akun: oldKas.nama_akun },
      });

      // ROLLBACK TrialBalance - kurangi nominal yang dihapus
      if (coa) {
        const nominalDihapus = parseFloat(oldKas.nominal ?? "0");

        await tx.trialBalance.update({
          where: { coaId: coa.kd_coa },
          data: {
            debet: { decrement: nominalDihapus }, // ✅ KURANGI dari saldo
            updated_at: new Date(),
          },
        });

        // Cek apakah masih ada transaksi lain
        const countCoa = await tx.generalLeadge.count({
          where: {
            coa_transaksi: coa.kd_coa,
            kode_transaksi: { not: kode },
          },
        });

        if (countCoa === 0) {
          await tx.trialBalance.deleteMany({
            where: { coaId: coa.kd_coa },
          });
        }
      }

      // Hapus dari generalLedger
      const deletedGL = await tx.generalLeadge.deleteMany({
        where: { kode_transaksi: kode },
      });

      // Hapus dari kasMasuk
      const deletedKasMasuk = await tx.kasMasuk.deleteMany({
        where: { kode },
      });

      return {
        success: true,
        stats: {
          kasMasuk: deletedKasMasuk.count,
          generalLeadge: deletedGL.count,
          trialBalance: 1,
        },
      };
    });
  }
}

export const kasMasukService = new KasMasukService();