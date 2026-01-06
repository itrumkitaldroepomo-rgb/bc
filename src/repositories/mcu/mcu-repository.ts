import { PrismaClient } from '@prisma/client';
import { CreatePasien, CreateRegPeriksa, CreatePendaftaranMCU } from '@/models/http/mcu/mcu-model';

const prisma = new PrismaClient();

export class PendaftaranMCURepository {
  // ================= INSERT 3 TABEL SEKALIGUS =================
  async createFullRegistration(
    pasienData: CreatePasien,
    regData: CreateRegPeriksa,
    mcuData: CreatePendaftaranMCU
  ) {
    return prisma.$transaction(async (tx) => {
      // ================= PASIEN =================
      const pasienExist = await tx.pasien.findUnique({
        where: { no_rkm_medis: pasienData.no_rkm_medis }
      });

      let pasien;
      if (pasienExist) {
        pasien = pasienExist;
      } else {
        pasien = await tx.pasien.create({
          data: {
            ...pasienData,
            no_ktp: pasienData.no_ktp ?? '-',
            jk: pasienData.jk ?? '-',
            tmp_lahir: pasienData.tmp_lahir ?? '-',
            tgl_lahir: pasienData.tgl_lahir ?? new Date(),
            alamat: pasienData.alamat ?? '-',
            tgl_daftar: pasienData.tgl_daftar ?? new Date(),
            nm_ibu: pasienData.nm_ibu ?? '-',
            gol_darah: pasienData.gol_darah ?? '-',
            pekerjaan: pasienData.pekerjaan ?? '-',
            stts_nikah: pasienData.stts_nikah ?? '-',
            agama: pasienData.agama ?? '-',
            no_tlp: pasienData.no_tlp ?? '-',
            umur: pasienData.umur ?? '-',
            pnd: pasienData.pnd ?? '-',
            keluarga: pasienData.keluarga ?? '-',
            namakeluarga: pasienData.namakeluarga ?? '-',
            kd_pj: pasienData.kd_pj ?? '-',
            no_peserta: pasienData.no_peserta ?? '-',
            kd_kel: pasienData.kd_kel ?? '-',
            kd_kec: pasienData.kd_kec ?? '-',
            kd_kab: pasienData.kd_kab ?? '-',
            pekerjaanpj: pasienData.pekerjaanpj ?? '-',
            alamatpj: pasienData.alamatpj ?? '-',
            kelurahanpj: pasienData.kelurahanpj ?? '-',
            kecamatanpj: pasienData.kecamatanpj ?? '-',
            kabupatenpj: pasienData.kabupatenpj ?? '-',
            perusahaan_pasien: pasienData.perusahaan_pasien ?? '-',
            suku_bangsa: pasienData.suku_bangsa ?? '-',
            bahasa_pasien: pasienData.bahasa_pasien ?? '-',
            cacat_fisik: pasienData.cacat_fisik ?? '-',
            email: pasienData.email ?? '-',
            nip: pasienData.nip ?? '-',
            kd_prop: pasienData.kd_prop ?? '-',
            propinsipj: pasienData.propinsipj ?? '-',
            created_at: pasienData.created_at ?? new Date(),
            updated_at: pasienData.updated_at ?? new Date()
          }
        });
      }

      // ================= REG_PERIKSA =================
      const regExist = await tx.reg_periksa.findUnique({
        where: { no_rawat: regData.no_rawat }
      });

      let reg;
      if (regExist) {
        reg = regExist;
      } else {
        reg = await tx.reg_periksa.create({
          data: {
            ...regData,
            no_rkm_medis: pasien.no_rkm_medis,
            created_at: regData.tgl_registrasi ?? new Date(),
            updated_at: new Date()
          }
        });
      }

      // ================= GENERATE NO ANTRIAN =================
      const generateNoAntrian = async () => {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        const dateString = `${yyyy}-${mm}-${dd}`;

        const last = await tx.pendaftaranMCU.findFirst({
          where: {
            createdAt: {
              gte: new Date(`${dateString}T00:00:00.000Z`),
              lte: new Date(`${dateString}T23:59:59.999Z`)
            }
          },
          orderBy: { createdAt: 'desc' } // pakai createdAt karena lebih aman di TS
        });

        let nextNumber = 1;
        if (last && last.noAntrian) {
          const parts = last.noAntrian.split('-');
          const lastNum = parseInt(parts[2]);
          nextNumber = lastNum + 1;
        }

        return `MCU-${yyyy}${mm}${dd}-${String(nextNumber).padStart(4, '0')}`;
      };

      const noAntrian = await generateNoAntrian();

      // ================= PENDAFTARAN MCU =================
      // ================= PENDAFTARAN MCU =================
      const mcuExist = await tx.pendaftaranMCU.findUnique({
        where: { kode: mcuData.kode }
      });

      let mcu;
      if (mcuExist) {
        mcu = mcuExist;
      } else {
        // generate noAntrian otomatis

        mcu = await tx.pendaftaranMCU.create({
          data: {
            kode: mcuData.kode,
            nama: mcuData.nama,
            noAntrian, // otomatis
            nik: mcuData.nik,
            jenisKelamin: mcuData.jenisKelamin,
            tempatLahir: mcuData.tempatLahir,
            tanggalLahir: new Date(mcuData.tanggalLahir),
            anakAnggota: mcuData.anakAnggota ?? false,
            alamat: mcuData.alamat,
            paketMCU: mcuData.paketMCU,
            keteranganMCU: mcuData.keteranganMCU,
            biaya: mcuData.biaya,
            tanggalPeriksa: new Date(mcuData.tanggalPeriksa),
            no_rkm_medis: pasien.no_rkm_medis,
            no_rawat: reg.no_rawat,
            createdAt: new Date(),
            updatedAt: new Date()
          }
        });
      }

      return { pasien, reg, mcu };
    });
  }

  // ================= GET ALL =================
  findAllMCU() {
    return prisma.pendaftaranMCU.findMany({
      include: {
        pasien: true,
        regPeriksa: true
      },
      orderBy: { createdAt: 'desc' }
    });
  }

  // ================= GET BY KODE =================
  findMCUByKode(kode: string) {
    return prisma.pendaftaranMCU.findUnique({
      where: { kode },
      include: {
        pasien: true,
        regPeriksa: true
      }
    });
  }

  // ================= UPDATE =================
  updateMCU(kode: string, data: Partial<CreatePendaftaranMCU>) {
    const updateData: any = { ...data };

    // convert tanggal
    if (data.tanggalLahir) updateData.tanggalLahir = new Date(data.tanggalLahir);
    if (data.tanggalPeriksa) updateData.tanggalPeriksa = new Date(data.tanggalPeriksa);

    // set updatedAt otomatis
    updateData.updatedAt = new Date();

    // hapus relasi
    delete updateData.pasien;
    delete updateData.regPeriksa;

    return prisma.pendaftaranMCU.update({
      where: { kode },
      data: updateData
    });
  }

  // ================= DELETE =================
  deleteMCU(kode: string) {
    return prisma.pendaftaranMCU.delete({
      where: { kode }
    });
  }
}
