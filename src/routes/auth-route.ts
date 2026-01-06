import { handleHTTPResponse } from '@/libs/http';
import { validatePayloadMiddleware } from '@/middlewares/validator-middleware';
import { loginModelValidator } from '@/models/http/auth-model';
import { loginService } from '@/services/auth-service';
import { Router } from 'express';

const router = Router();

router.post('/login', validatePayloadMiddleware(loginModelValidator), async (req, res) => {
  const httpResponse = await loginService(req.body);
  return handleHTTPResponse(res, httpResponse);
});

export default router;
