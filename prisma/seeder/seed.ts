import { PrismaClient } from '@prisma/client';
import { hash } from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding ...');

  const hashedPassword = await hash('12345678', 10);

  // Create Cabang if it doesn't exist
  await prisma.cabang.upsert({
    where: { kode: '001' },
    update: {},
    create: {
      kode: '001',
      nama: 'UDD - PMI Kota Surabaya',
      alamat_1: 'Jl. Embong Ploso 7-15',
      alamat_2: 'Surabaya',
      kode_pos: '60271',
      no_telp: '0315313289',
      status: true
    }
  });

  // Create Jabatan if it doesn't exist
  await prisma.jabatan.upsert({
    where: { kode: '001' },
    update: {},
    create: {
      kode: '001',
      nama: 'Administrator'
    }
  });

  // Create Bagian Petugas if it doesn't exist
  await prisma.bagianPetugas.upsert({
    where: { kode: '001' },
    update: {},
    create: {
      kode: '001',
      nama: 'Administrator'
    }
  });

  // Create Hak Akses if it doesn't exist
  const hakAkses = [
    { kode: '001', nama: 'create:hak-akses' },
    { kode: '002', nama: 'read:hak-akses' },
    { kode: '003', nama: 'update:hak-akses' },
    { kode: '004', nama: 'delete:hak-akses' }
  ];

  for (const hak of hakAkses) {
    await prisma.hakAkses.upsert({
      where: { kode: hak.kode },
      update: { nama: hak.nama },
      create: hak
    });
  }

  // Create Admin Petugas
  await prisma.petugas.upsert({
    where: { kode: 'ADM' },
    update: {
      hak_akses: {
        deleteMany: {},
        create: [
          { hak_akses: { connect: { kode: '001' } } },
          { hak_akses: { connect: { kode: '002' } } },
          { hak_akses: { connect: { kode: '003' } } },
          { hak_akses: { connect: { kode: '004' } } }
        ]
      }
    },
    create: {
      kode: 'ADM',
      nama: 'Admin',
      password: hashedPassword,
      alamat_1: 'PMI',
      kode_pos: '60271',
      no_telp: '0315313289',
      kode_cabang: '001',
      kode_jabatan: '001',
      kode_bagian: '001',
      hak_akses: {
        create: [
          { hak_akses: { connect: { kode: '001' } } },
          { hak_akses: { connect: { kode: '002' } } },
          { hak_akses: { connect: { kode: '003' } } },
          { hak_akses: { connect: { kode: '004' } } }
        ]
      }
    }
  });

  await prisma.biayaCrossTest.upsert({
    where: { kode: '001' },
    update: {
      harga: 75000
    },
    create: {
      kode: '001',
      harga: 75000
    }
  });

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
