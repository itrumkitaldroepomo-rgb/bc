import 'express-async-errors';
// !express-async-errors must be on top (before import express)
import express from 'express';

import {
  globalErrorMiddleware,
  notFoundMiddleware,
  reqLoggerMiddleware
} from '@/middlewares/base-middleware';

import cors from '@/configs/cors';
import authRoutes from '@/routes/auth-route';
import bagianPetugasRoutes from '@/routes/master/bagian-petugas-route';
import baseRoutes from '@/routes/master/base-route';
import cabangRoutes from '@/routes/master/cabang-route';
import hakAksesRoutes from '@/routes/master/hak-akses-route';
import jabatanRoutes from '@/routes/master/jabatan-route';
import kewarganegaraanRoutes from '@/routes/master/kewarganegaraan-route';
import pekerjaanRoutes from '@/routes/master/pekerjaan-route';
import kelompokBarangRoutes from '@/routes/master/kelompok-barang-route';
import wilayahRoutes from '@/routes/master/wilayah-route';
import kecamatanRoutes from '@/routes/master/kecamatan-route';
import petugasRoutes from '@/routes/master/petugas-route';
import bagianRumahSakitRoutes from '@/routes/master/bagian-rs-route';
import kelompokBiayaRoutes from '@/routes/master/kelompok-biaya-route';
import diagnosaRoutes from '@/routes/master/diagnosa-route';
import metodeSerologiRoutes from '@/routes/master/metode-serologi-route';
import reagenSerologiRoutes from '@/routes/master/reagen-serologi-route';
import jenisBiayaRoutes from '@/routes/master/jenis-biaya-route';
import kelasTujuanDarahRoutes from '@/routes/master/kelas-tujuan-darah-route';

import asalDarahRoutes from '@/routes/master/asal-darah-route';
import kelompokRumahSakitRoutes from '@/routes/master/kelompok-rs-route';
import tujuanDarahRoutes from '@/routes/master/tujuan-darah-route';
import jenisDarahRoutes from '@/routes/master/jenis-darah-route';
import mobilUnitRoutes from '@/routes/master/mobil-unit-route';
import biayaCrossTestRoutes from '@/routes/master/biaya-cross-test-route';
import pasienPolisitemiRoutes from '@/routes/master/pasien-polisitemi-route';
import bankDarahRoutes from '@/routes/master/bank-darah-route';
import serviceCostRoutes from '@/routes/master/service-cost-route';

import coaRoutes from '@/routes/keuangan/coa-route';
import programkerjaRoutes from '@/routes/keuangan/program-kerja-route';
import rekananRoutes from '@/routes/keuangan/rekanan-route'
import kasmasukRoutes from '@/routes/keuangan/kas-masuk-route'
import kaskeluarRoutes from '@/routes/keuangan/kas-keluar-route'
import penyesuaianRoutes from  '@/routes/keuangan/penyesuaian-route'
import checkUpRoutes from '@/routes/mcu/mcu-route'

const app = express();

/**----------------------
 *    MIDDLEWARES
 *------------------------**/
app.use(express.json());
app.use(cors);
app.use(reqLoggerMiddleware);

/**----------------------
 *    ROUTES HANDLING
 *------------------------**/

app.use('/auth', authRoutes);
app.use('/', baseRoutes);
app.use('/cabang', cabangRoutes);
app.use('/petugas', petugasRoutes);
app.use('/hak-akses', hakAksesRoutes);
app.use('/bagian-petugas', bagianPetugasRoutes);
app.use('/jabatan', jabatanRoutes);
app.use('/kewarganegaraan', kewarganegaraanRoutes);
app.use('/pekerjaan', pekerjaanRoutes);
app.use('/kelompok-barang', kelompokBarangRoutes);
app.use('/kelompok-biaya', kelompokBiayaRoutes);
app.use('/wilayah', wilayahRoutes);
app.use('/kecamatan', kecamatanRoutes);
app.use('/bagian-rs', bagianRumahSakitRoutes);
app.use('/diagnosa', diagnosaRoutes);
app.use('/metode-serologi', metodeSerologiRoutes);
app.use('/reagen-serologi', reagenSerologiRoutes);
app.use('/jenis-biaya', jenisBiayaRoutes);
app.use('/kelas-tujuan-darah', kelasTujuanDarahRoutes);

app.use('/asal-darah', asalDarahRoutes);
app.use('/kelompok-rs', kelompokRumahSakitRoutes);
app.use('/tujuan-darah', tujuanDarahRoutes);
app.use('/jenis-darah', jenisDarahRoutes);
app.use('/mobil-unit', mobilUnitRoutes);
app.use('/biaya-cross-test', biayaCrossTestRoutes);
app.use('/pasien-polisitemi', pasienPolisitemiRoutes);
app.use('/bank-darah', bankDarahRoutes);
app.use('/service-cost', serviceCostRoutes);

app.use('/api/coa', coaRoutes); 
app.use('/api/program-kerja', programkerjaRoutes); 
app.use('/api/rekanan', rekananRoutes); 
app.use('/api/kas-masuk', kasmasukRoutes); 
app.use('/api/kas-keluar', kaskeluarRoutes);
app.use('/api/penyesuaian', penyesuaianRoutes);

app.use('/check-up', checkUpRoutes);








/**----------------------
 *    GLOBAL HANDLING
 *------------------------**/
app.use('/*', notFoundMiddleware);
app.use(globalErrorMiddleware);

export default app;
