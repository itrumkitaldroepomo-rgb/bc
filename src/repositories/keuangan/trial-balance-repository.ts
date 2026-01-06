import { PrismaClient, PosSaldo, PosLaporan } from "@prisma/client";
import {
  CreateTrialBalanceModel,
  UpdateTrialBalanceModel,
} from "@/models/http/keuangan/trial-balance-model";

const prisma = new PrismaClient();

export const trialBalanceRepository = {
  // 🔹 Ambil semua TrialBalance
  async findAll() {
    return prisma.trialBalance.findMany({
      include: {
        coa: {
          select: {
            nama_akun: true,
            kategori_1: true,
            kategori_2: true,
            possaldo: true,
            poslaporan: true,
          },
        },
      },
      orderBy: { kode: "asc" },
    });
  },

  // 🔹 Ambil TrialBalance berdasarkan kode
  async findByKode(kode: string) {
    return prisma.trialBalance.findUnique({
      where: { kode },
      include: {
        coa: {
          select: {
            nama_akun: true,
            kategori_1: true,
            kategori_2: true,
            possaldo: true,
            poslaporan: true,
          },
        },
      },
    });
  },

  // 🔹 Buat atau update TrialBalance baru
  async create(data: CreateTrialBalanceModel) {
    if (!data.kode && !data.nama_akun) {
      throw new Error("Field 'kode' atau 'nama_akun' wajib diisi.");
    }

    // 🔍 Cari COA berdasar kd_coa atau nama_akun
    let coa = await prisma.coa.findUnique({
      where: { kd_coa: data.kode ?? "" },
    });

    if (!coa && data.nama_akun) {
      coa = await prisma.coa.findUnique({ where: { nama_akun: data.nama_akun } });
    }

    // 🧩 Jika COA belum ada, buat otomatis
    if (!coa) {
      coa = await prisma.coa.create({
        data: {
          kd_coa: data.kode ?? `AUTO-${Date.now()}`,
          nama_akun: data.nama_akun ?? `Akun ${data.kode ?? "Baru"}`,
          kategori_1: data.kategori1 ?? "-",
          kategori_2: data.kategori2 ?? "-",
          possaldo: data.pos_saldo === "K" ? PosSaldo.K : PosSaldo.D,
          poslaporan: data.pos_laporan === "NR" ? PosLaporan.NR : PosLaporan.LR,
        },
      });
    }

    // 🔁 Jika TrialBalance sudah ada → update
    const existing = await prisma.trialBalance.findFirst({
      where: { coaId: coa.kd_coa },
    });

    const baseData = {
      saDebet: parseFloat(data.saDebet?.toString() ?? "0"),
      saKredit: parseFloat(data.saKredit?.toString() ?? "0"),
      debet: parseFloat(data.debet?.toString() ?? "0"),
      kredit: parseFloat(data.kredit?.toString() ?? "0"),
      laba_Debet: parseFloat(data.laba_Debet?.toString() ?? "0"),
      laba_Kredit: parseFloat(data.laba_Kredit?.toString() ?? "0"),
      neraca_Debet: parseFloat(data.neraca_Debet?.toString() ?? "0"),
      neraca_Kredit: parseFloat(data.neraca_Kredit?.toString() ?? "0"),
      nama_akun: coa.nama_akun,
      kategori1: coa.kategori_1,
      kategori2: coa.kategori_2,
      pos_saldo: coa.possaldo,
      pos_laporan: coa.poslaporan,
      coa: { connect: { kd_coa: coa.kd_coa } },
    };

    if (existing) {
      return prisma.trialBalance.update({
        where: { kode: existing.kode },
        data: baseData,
      });
    }

    // 🆕 Kalau belum ada, buat baru
    return prisma.trialBalance.create({
      data: {
        kode: data.kode ?? coa.kd_coa ?? `AUTO-${Date.now()}`,
        ...baseData,
      },
    });
  },

  // 🔹 Update TrialBalance
  async update(kode: string, data: UpdateTrialBalanceModel) {
    const existing = await prisma.trialBalance.findUnique({ where: { kode } });
    if (!existing) throw new Error(`TrialBalance dengan kode "${kode}" tidak ditemukan`);

    let coaId = existing.coaId;
    if (!coaId) {
      const coa = await prisma.coa.findUnique({ where: { kd_coa: kode } });
      if (coa) coaId = coa.kd_coa;
    }

    // 🧩 Hanya field valid yang diupdate
    const safeData = {
      saDebet: data.saDebet ?? existing.saDebet,
      saKredit: data.saKredit ?? existing.saKredit,
      debet: data.debet ?? existing.debet,
      kredit: data.kredit ?? existing.kredit,
      laba_Debet: data.laba_Debet ?? existing.laba_Debet,
      laba_Kredit: data.laba_Kredit ?? existing.laba_Kredit,
      neraca_Debet: data.neraca_Debet ?? existing.neraca_Debet,
      neraca_Kredit: data.neraca_Kredit ?? existing.neraca_Kredit,
      kategori1: data.kategori1 ?? existing.kategori1,
      kategori2: data.kategori2 ?? existing.kategori2,
      pos_saldo: data.pos_saldo ?? existing.pos_saldo,
      pos_laporan: data.pos_laporan ?? existing.pos_laporan,
      nama_akun: data.nama_akun ?? existing.nama_akun,
      coaId,
      updated_at: new Date(),
    };

    return prisma.trialBalance.update({
      where: { kode },
      data: safeData,
    });
  },

  // 🔹 Hapus TrialBalance
  async delete(kode: string) {
    const existing = await prisma.trialBalance.findUnique({ where: { kode } });
    if (!existing)
      throw new Error(`TrialBalance dengan kode "${kode}" tidak ditemukan`);
    return prisma.trialBalance.delete({ where: { kode } });
  },

  // 🔹 Inisialisasi TrialBalance untuk semua COA (auto setup)
  async initializeAll() {
    const coaList = await prisma.coa.findMany();
    const results = [];

    for (const coa of coaList) {
      const existing = await prisma.trialBalance.findUnique({
        where: { coaId: coa.kd_coa },
      });

      if (!existing) {
        const created = await prisma.trialBalance.create({
          data: {
            kode: `TB-${coa.kd_coa}`,
            coaId: coa.kd_coa,
            nama_akun: coa.nama_akun,
            kategori1: coa.kategori_1,
            kategori2: coa.kategori_2,
            pos_saldo: coa.possaldo,
            pos_laporan: coa.poslaporan,
            saDebet: 0,
            saKredit: 0,
            debet: 0,
            kredit: 0,
            laba_Debet: 0,
            laba_Kredit: 0,
            neraca_Debet: 0,
            neraca_Kredit: 0,
          },
        });
        results.push(created);
      }
    }

    return results;
  },
};
