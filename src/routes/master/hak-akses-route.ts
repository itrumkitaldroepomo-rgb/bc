import { handleHTTPResponse } from '@/libs/http';
import { mustAuthMiddleware } from '@/middlewares/auth-middleware';
import { checkHakAkses } from '@/middlewares/hak-akses-middleware';
import { validatePayloadMiddleware } from '@/middlewares/validator-middleware';
import { paginationQueryValidator } from '@/models/common/pagination-model';
import {
  getAllHakAksesService,
  getHakAksesByKodeService
} from '@/services/master/hak-akses-service';
import { Router } from 'express';

const router = Router();

router.use(mustAuthMiddleware);
router.use(checkHakAkses('hak-akses'));

router.get('/', validatePayloadMiddleware(paginationQueryValidator, 'query'), async (req, res) => {
  const httpResponse = await getAllHakAksesService(req.query as any);
  return handleHTTPResponse(res, httpResponse);
});

router.get('/:kode', async (req, res) => {
  const httpResponse = await getHakAksesByKodeService(req.params.kode);
  return handleHTTPResponse(res, httpResponse);
});

export default router;
