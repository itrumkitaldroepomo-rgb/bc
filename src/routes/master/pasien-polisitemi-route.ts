import { handleHTTPResponse } from '@/libs/http';
import { mustAuthMiddleware } from '@/middlewares/auth-middleware';
import { validatePayloadMiddleware } from '@/middlewares/validator-middleware';
import { paginationQueryValidator } from '@/models/common/pagination-model';
import {
  createPasienPolisitemiModelValidator,
  updatePasienPolisitemiModelValidator
} from '@/models/http/master/pasien-polisitemi-model';
import {
  createPasienPolisitemiService,
  deletePasienPolisitemiService,
  getAllPasienPolisitemiService,
  getPasienPolisitemiByKodeService,
  updatePasienPolisitemiService
} from '@/services/master/pasien-polisitemi-service';
import { Router } from 'express';

const router = Router();

router.use(mustAuthMiddleware);

// Create Pasien Polisitemi
router.post(
  '/',
  validatePayloadMiddleware(createPasienPolisitemiModelValidator),
  async (req, res) => {
    const httpResponse = await createPasienPolisitemiService(req.body);
    return handleHTTPResponse(res, httpResponse);
  }
);

// Get all Pasien Polisitemi
router.get('/', validatePayloadMiddleware(paginationQueryValidator, 'query'), async (req, res) => {
  const httpResponse = await getAllPasienPolisitemiService(req.query as any);
  return handleHTTPResponse(res, httpResponse);
});

// Get Pasien Polisitemi by kode
router.get('/:kode', async (req, res) => {
  const httpResponse = await getPasienPolisitemiByKodeService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

// Update Pasien Polisitemi
router.put(
  '/:kode',
  validatePayloadMiddleware(updatePasienPolisitemiModelValidator),
  async (req, res) => {
    const httpResponse = await updatePasienPolisitemiService(req.params.kode, req.body);
    return handleHTTPResponse(res, httpResponse);
  }
);

// Delete Pasien Polisitemi
router.delete('/:kode', async (req, res) => {
  const httpResponse = await deletePasienPolisitemiService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

export default router;
