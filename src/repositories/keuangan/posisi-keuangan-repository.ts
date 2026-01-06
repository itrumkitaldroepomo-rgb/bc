import db from "@/externals/db";

/**
 * Ambil semua Posisi Keuangan, optional filter by tanggal
 */
export const getAllPosisiKeuangan = async (start?: Date, end?: Date, programKode?: string) => {
  const where: any = {};

  if (start && end) where.tgl = { gte: start, lte: end };
  else if (start) where.tgl = { gte: start };
  else if (end) where.tgl = { lte: end };

  if (programKode) where.kode_program = programKode; // 🔍 filter program kerja

  return await db.generalLeadge.findMany({
    where,
    include: { coa: true, programKerja: true, penyesuaian: true },
    orderBy: { tgl: "asc" },
  });
};

/**
 * Ambil Posisi Keuangan by kode
 */
export const getPosisiKeuanganByKode = async (kode: string) => {
  return await db.generalLeadge.findUnique({
    where: { kode },
    include: { coa: true, programKerja: true, penyesuaian: true },
  });
};

/**
 * Create Posisi Keuangan dan update/insert Trial Balance
 */
export const createPosisiKeuangan = async (data: any) => {
  return await db.$transaction(async (tx) => {
     // 1️⃣ Validasi program kerja
    if (data.kode_program) {
      const programExists = await tx.programKerja.findUnique({ 
        where: { kode: data.kode_program } 
      });
      if (!programExists) throw new Error(`Program kerja '${data.kode_program}' tidak ditemukan`);
    }

    // 2️⃣ Generate kode penyesuaian baru bila belum ada
    let kodePenyesuaian = data.kode_penyesuaian;
    if (!kodePenyesuaian) {
      const allPenyesuaian = await tx.penyesuaian.findMany({ select: { kode: true } });
      let maxNumber = 0;
      allPenyesuaian.forEach((item) => {
        const match = item.kode.match(/PNY-(\d+)/);
        if (match) {
          const num = parseInt(match[1], 10);
          if (num > maxNumber) maxNumber = num;
        }
      });
      const nextNumber = (maxNumber + 1).toString().padStart(3, "0");
      kodePenyesuaian = `PNY-${nextNumber}`;
    }

    // 3️⃣ Cek apakah penyesuaian benar-benar ada
    const penyesuaianExists = await tx.penyesuaian.findUnique({ where: { kode: kodePenyesuaian } });

const allGL = await tx.generalLeadge.findMany({ select: { kode: true } });
let maxGL = 0;
allGL.forEach((g) => {
  const match = g.kode.match(/(\d+)/);
  if (match) {
    const num = parseInt(match[1], 10);
    if (num > maxGL) maxGL = num;
  }
});
const kodeGL = `GL-${(maxGL + 1).toString().padStart(3, "0")}`;

    // 🧠 Utility: konversi tanggal ke objek Date
    const toDateSafe = (val: any): Date => {
      try {
        if (!val) return new Date();
        const parsed = new Date(val);
        if (isNaN(parsed.getTime())) return new Date(); // fallback
        return parsed;
      } catch {
        return new Date();
      }
    };

      // ⚙️ Pisahkan kode_penyesuaian agar tidak ikut ke Prisma
    const { kode_program,kode_penyesuaian,coa_transaksi,rekening_kas, ...rest } = data;
let coaKode = coa_transaksi;

// Jika yang dikirim adalah nama_akun, cari kd_coa-nya
if (coa_transaksi) {
  const coaByName = await tx.coa.findFirst({
    where: { nama_akun: coa_transaksi },
  });

  if (coaByName) {
    coaKode = coaByName.kd_coa; // gunakan kd_coa yang valid
  }
}

// Validasi terakhir, pastikan COA ditemukan
if (coaKode) {
  const coaExists = await tx.coa.findUnique({
    where: { kd_coa: coaKode },
  });
  if (!coaExists) {
    throw new Error(`COA dengan kd_coa "${coaKode}" tidak ditemukan di tabel Coa`);
  }
}
  const rekeningKasSafe = rekening_kas || coaKode || "-";

    const generalLedger = await tx.generalLeadge.create({
      data: {
    kode: kodeGL,
    no_dokumen: rest.no_dokumen,
    program_kerja: rest.program_kerja,
    referensi: rest.referensi,
    nama_akun: rest.nama_akun,
    nominal_debit: rest.nominal_debit,
    nominal_kredit: rest.nominal_kredit,
    nominal_rp: rest.nominal_rp,
    keterangan: rest.keterangan,
    saldo_awal: rest.saldo_awal,
    dibayarkan_ke: rest.dibayarkan_ke,
    rekening_kas: rekeningKasSafe,
    kode_transaksi: rest.kode_transaksi,
    lawan_transaksi: rest.lawan_transaksi,
    terima_Dari: rest.terima_Dari,
    bs: rest.bs,
    pl: rest.pl,
    inventory: rest.inventory,
    hutang: rest.hutang,
    piutang: rest.piutang,
    tgl: toDateSafe(data.tgl),

    programKerja: kode_program
      ? { connect: { kode: kode_program } }
      : undefined,

    penyesuaian: penyesuaianExists
      ? { connect: { kode: kodePenyesuaian  } }
      : undefined,

     // Relasi Coa
      coa: coaKode ? {
        connect: { kd_coa: coaKode }
      } : undefined,
        
  },
  
  include: {
    coa: true,
    programKerja: true,
    penyesuaian: true,
  },
    });
console.log("DEBUG COA CONNECT =>", coa_transaksi);
    if (generalLedger.nama_akun) {
      const coaData = await tx.coa.findUnique({ 
        where: { 
          nama_akun: generalLedger.nama_akun,
           }, 
        select: { kd_coa: true, nama_akun: true } });

      if (coaData) {
        const existingTrial = await tx.trialBalance.findFirst({ where: { kode: coaData.kd_coa } });
        const debit = Number(data.nominal_debit ?? 0);
        const kredit = Number(data.nominal_kredit ?? 0);

        const trialData = {
          kode: `TB-${Date.now()}`,
          nama_akun: coaData.nama_akun,
          saDebet: 0,
          saKredit: 0,
          debet: debit,
          kredit: kredit,
          laba_Debet: 0,
          laba_Kredit: 0,
          neraca_Debet: 0,
          neraca_Kredit: 0,
          kategori1: data.kategori1 ?? null,
          kategori2: data.kategori2 ?? null,
          pos_saldo: data.pos_saldo ?? null,
          pos_laporan: data.pos_laporan ?? null,
        };

        if (existingTrial) {
          await tx.trialBalance.update({
            where: { kode: existingTrial.kode },
            data: {
              debet: existingTrial.debet + debit,
              kredit: existingTrial.kredit + kredit,
              updated_at: new Date(),
            },
          });
        } else {
          await tx.trialBalance.create({ data: trialData });
        }
      }
    }

    return generalLedger;
    
  });
};

/**
 * Update Posisi Keuangan dan update Trial Balance
 */
/**
 * Update Posisi Keuangan dan update Trial Balance
 */
export const updatePosisiKeuangan = async (kode_transaksi : string, data: any) => {
  return await db.$transaction(async (tx) => {

    
    // 1️⃣ Cari generalLeadge berdasarkan KODE (bukan kode_transaksi)
    const existingGL = await tx.generalLeadge.findFirst({
      where: { kode_transaksi  },
      include: { penyesuaian: true, coa: true, programKerja: true },
    });
  
    if (!existingGL)
      throw new Error(`Data dengan kode '${kode_transaksi }' tidak ditemukan`);

    // 2️⃣ Validasi program kerja
    if (data.kode_program) {
      const programExists = await tx.programKerja.findUnique({
        where: { kode: data.kode_program },
      });
      if (!programExists)
        throw new Error(`Program kerja '${data.kode_program}' tidak ditemukan`);
    }

    const toStringSafe = (val: any): string => {
      if (val === undefined || val === null) return "0";
      const num = Number(val);
      return isNaN(num) ? "0" : num.toString();
    };

    const toNumberSafe = (val: any): number => {
      const num = Number(val);
      return isNaN(num) ? 0 : num;
    };existingGL

    // 3️⃣ Update generalLeadge
    const updateGLData: any = {
      no_dokumen: data.no_dokumen ?? existingGL.no_dokumen,
      referensi: data.referensi ?? existingGL.referensi,
      nominal_debit: data.nominal_debit !== undefined ? toStringSafe(data.nominal_debit) : existingGL.nominal_debit,
      nominal_kredit: data.nominal_kredit !== undefined ? toStringSafe(data.nominal_kredit) : existingGL.nominal_kredit,
      nominal_rp: data.nominal_rp !== undefined ? toStringSafe(data.nominal_rp) : existingGL.nominal_rp,
      keterangan: data.keterangan ?? existingGL.keterangan,
      rekening_kas: data.rekening_kas ?? existingGL.rekening_kas,
      terima_Dari: data.terima_Dari ?? existingGL.terima_Dari,
      nama_akun: data.nama_akun ?? existingGL.nama_akun,
      lawan_transaksi: data.lawan_transaksi ?? existingGL.lawan_transaksi,
      tgl: data.tgl ? new Date(data.tgl) : existingGL.tgl,
      saldo_awal: data.saldo_awal !== undefined ? toStringSafe(data.saldo_awal) : existingGL.saldo_awal,
      dibayarkan_ke: data.dibayarkan_ke ?? existingGL.dibayarkan_ke,
      bs: data.bs !== undefined ? toStringSafe(data.bs) : existingGL.bs,
      pl: data.pl !== undefined ? toStringSafe(data.pl) : existingGL.pl,
      inventory: data.inventory !== undefined ? toStringSafe(data.inventory) : existingGL.inventory,
      hutang: data.hutang !== undefined ? toStringSafe(data.hutang) : existingGL.hutang,
      piutang: data.piutang !== undefined ? toStringSafe(data.piutang) : existingGL.piutang,
      programKerja: data.kode_program
        ? { connect: { kode: data.kode_program } }
        : undefined,
      coa: existingGL.coa
        ? { connect: { kd_coa: existingGL.coa.kd_coa } }
        : undefined,
    };

    const updatedGL = await tx.generalLeadge.update({
      where: { kode: existingGL.kode },
      data: updateGLData,
      include: { coa: true, programKerja: true, penyesuaian: true },
    });

    // 4️⃣ Update Trial Balance
    if (updatedGL.coa) {
      const existingTB = await tx.trialBalance.findFirst({
        where: { kode: updatedGL.coa.kd_coa },
      });

      if (!existingTB)
        throw new Error(
          `TrialBalance untuk COA kode '${updatedGL.coa.kd_coa}' tidak ditemukan`
        );

      const updateTBData: any = {
        updated_at: new Date(),
      };

      const debitDiff = toNumberSafe(data.nominal_debit) - toNumberSafe(existingGL.nominal_debit);
      if (debitDiff !== 0) updateTBData.debet = existingTB.debet + debitDiff;

      const kreditDiff = toNumberSafe(data.nominal_kredit) - toNumberSafe(existingGL.nominal_kredit);
      if (kreditDiff !== 0) updateTBData.kredit = existingTB.kredit + kreditDiff;

      if (data.kategori1 !== undefined) updateTBData.kategori1 = data.kategori1;
      if (data.kategori2 !== undefined) updateTBData.kategori2 = data.kategori2;
      if (data.pos_saldo !== undefined) updateTBData.pos_saldo = data.pos_saldo;
      if (data.pos_laporan !== undefined) updateTBData.pos_laporan = data.pos_laporan;

      await tx.trialBalance.update({
        where: { kode: existingTB.kode },
        data: updateTBData,
      });
    }

    return updatedGL;
  });
};






/**
 * Delete Posisi Keuangan dan update Trial Balance
 */
export const deletePosisiKeuangan = async (kode_transaksi: string) => {
  return await db.$transaction(async (tx) => {
    // 1️⃣ Cek apakah generalLeadge dengan kode_transaksi ini ada
    const existingGL = await tx.generalLeadge.findFirst({
      where: { kode_transaksi },
      include: { coa: true },
    });

    if (!existingGL) {
      throw new Error(`Transaksi dengan kode '${kode_transaksi}' tidak ditemukan`);
    }

    // 2️⃣ Hapus data kasMasuk terkait
    await tx.kasMasuk.deleteMany({
      where: { kode: kode_transaksi },
    });

    // 3️⃣ Kurangi atau hapus data trialBalance (hanya kalau tidak dipakai transaksi lain)
    if (existingGL.coa) {
      const existingTB = await tx.trialBalance.findFirst({
        where: { kode: existingGL.coa.kd_coa },
      });

      if (existingTB) {
        // Hitung pengurangan saldo debet/kredit berdasarkan transaksi yang dihapus
        const debitDiff = Number(existingGL.nominal_debit ?? 0);
        const kreditDiff = Number(existingGL.nominal_kredit ?? 0);

        // Cek apakah masih ada transaksi lain dengan COA yang sama
        const otherGL = await tx.generalLeadge.count({
          where: { coa_transaksi: existingGL.coa.kd_coa, NOT: { kode_transaksi } },
        });

        if (otherGL === 0) {
          // Jika tidak ada transaksi lain, hapus total
          await tx.trialBalance.delete({
            where: { kode: existingGL.coa.kd_coa },
          });
        } else {
          // Jika masih ada transaksi lain, cukup kurangi saldo
          await tx.trialBalance.update({
            where: { kode: existingTB.kode },
            data: {
              debet: existingTB.debet - debitDiff,
              kredit: existingTB.kredit - kreditDiff,
              updated_at: new Date(),
            },
          });
        }
      }
    }

    // 4️⃣ Hapus generalLeadge terakhir
    await tx.generalLeadge.delete({
      where: { kode: existingGL.kode },
    });

    return { message: `Transaksi ${kode_transaksi} berhasil dihapus.` };
  });
};
