import { handleHTTPResponse } from '@/libs/http';
import { mustAuthMiddleware } from '@/middlewares/auth-middleware';
import { checkHakAkses } from '@/middlewares/hak-akses-middleware';
import { validatePayloadMiddleware } from '@/middlewares/validator-middleware';
import { paginationQueryValidator } from '@/models/common/pagination-model';
import {
  createPetugasModelValidator,
  updateHakAksesPetugasModelValidator,
  updatePetugasModelValidator
} from '@/models/http/master/petugas-model';
import {
  createPetugasService,
  deletePetugasService,
  getAllPetugasService,
  getPetugasByKodeService,
  updateHakAksesPetugasService,
  updatePetugasService
} from '@/services/master/petugas-service';
import { Router } from 'express';
import multer from 'multer';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

router.use(mustAuthMiddleware);
router.use(checkHakAkses('petugas'));

router.post(
  '/',
  upload.single('tanda_tangan'),
  validatePayloadMiddleware(createPetugasModelValidator),
  async (req, res) => {
    const httpResponse = await createPetugasService(req.body, req.user.cabang.kode);
    return handleHTTPResponse(res, httpResponse);
  }
);

router.get('/', validatePayloadMiddleware(paginationQueryValidator, 'query'), async (req, res) => {
  const httpResponse = await getAllPetugasService(req.query as any);
  return handleHTTPResponse(res, httpResponse);
});

router.get('/me', async (req, res) => {
  const httpResponse = await getPetugasByKodeService(req.user.kode);
  return handleHTTPResponse(res, httpResponse);
});

router.get('/:kode', async (req, res) => {
  const httpResponse = await getPetugasByKodeService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

router.put('/:kode', validatePayloadMiddleware(updatePetugasModelValidator), async (req, res) => {
  const httpResponse = await updatePetugasService(req.params.kode, req.body);
  return handleHTTPResponse(res, httpResponse);
});

router.put(
  '/:kode/hak-akses',
  validatePayloadMiddleware(updateHakAksesPetugasModelValidator),
  async (req, res) => {
    const httpResponse = await updateHakAksesPetugasService(req.params.kode, req.body);
    return handleHTTPResponse(res, httpResponse);
  }
);

router.delete('/:kode', async (req, res) => {
  const httpResponse = await deletePetugasService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

export default router;
