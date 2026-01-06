import { handleHTTPResponse } from '@/libs/http';
import { mustAuthMiddleware } from '@/middlewares/auth-middleware';
import { validatePayloadMiddleware } from '@/middlewares/validator-middleware';
import {
  createBankDarahModelValidator,
  getAllBankDarahValidator,
  updateBankDarahModelValidator
} from '@/models/http/master/bank-darah-model';
import {
  createBankDarahService,
  deleteBankDarahService,
  getAllBankDarahService,
  getBankDarahByKodeService,
  updateBankDarahService
} from '@/services/master/bank-darah-service';
import { Router } from 'express';

const router = Router();

router.use(mustAuthMiddleware);

// Create Bank Darah
router.post('/', validatePayloadMiddleware(createBankDarahModelValidator), async (req, res) => {
  const httpResponse = await createBankDarahService(req.body);
  return handleHTTPResponse(res, httpResponse);
});

// Get all Bank Darah with pagination
router.get('/', validatePayloadMiddleware(getAllBankDarahValidator, 'query'), async (req, res) => {
  const httpResponse = await getAllBankDarahService(req.query as any);
  return handleHTTPResponse(res, httpResponse);
});

// Get Bank Darah by kode
router.get('/:kode', async (req, res) => {
  const httpResponse = await getBankDarahByKodeService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

// Update Bank Darah
router.put('/:kode', validatePayloadMiddleware(updateBankDarahModelValidator), async (req, res) => {
  const httpResponse = await updateBankDarahService(req.params.kode, req.body);
  return handleHTTPResponse(res, httpResponse);
});

// Delete Bank Darah
router.delete('/:kode', async (req, res) => {
  const httpResponse = await deleteBankDarahService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

export default router;
