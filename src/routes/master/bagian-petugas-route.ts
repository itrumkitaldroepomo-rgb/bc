import { handleHTTPResponse } from '@/libs/http';
import { mustAuthMiddleware } from '@/middlewares/auth-middleware';
import { validatePayloadMiddleware } from '@/middlewares/validator-middleware';
import { paginationQueryValidator } from '@/models/common/pagination-model';
import {
  createBagianPetugasModelValidator,
  updateBagianPetugasModelValidator
} from '@/models/http/master/bagian-petugas-model';
import {
  createBagianPetugasService,
  deleteBagianPetugasService,
  getAllBagianPetugasService,
  getBagianPetugasByKodeService,
  updateBagianPetugasService
} from '@/services/master/bagian-petugas-service';
import { Router } from 'express';

const router = Router();

router.use(mustAuthMiddleware);

// Create Bagian Petugas
router.post('/', validatePayloadMiddleware(createBagianPetugasModelValidator), async (req, res) => {
  const httpResponse = await createBagianPetugasService(req.body);
  return handleHTTPResponse(res, httpResponse);
});

// Get all Bagian Petugas with pagination
router.get('/', validatePayloadMiddleware(paginationQueryValidator, 'query'), async (req, res) => {
  const httpResponse = await getAllBagianPetugasService(req.query as any);
  return handleHTTPResponse(res, httpResponse);
});

// Get Bagian Petugas by kode
router.get('/:kode', async (req, res) => {
  const httpResponse = await getBagianPetugasByKodeService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

// Update Bagian Petugas
router.put(
  '/:kode',
  validatePayloadMiddleware(updateBagianPetugasModelValidator),
  async (req, res) => {
    const httpResponse = await updateBagianPetugasService(req.params.kode, req.body);
    return handleHTTPResponse(res, httpResponse);
  }
);

// Delete Bagian Petugas
router.delete('/:kode', async (req, res) => {
  const httpResponse = await deleteBagianPetugasService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

export default router;
