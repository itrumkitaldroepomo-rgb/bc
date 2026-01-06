import { Router } from 'express';
import { KasKeluarService } from '@/services/keuangan/kas-keluar-service';
import { kasKeluarSchema } from '@/models/http/keuangan/kas-keluar-model';
import { ZodError } from 'zod';

const router = Router();
const kasKeluarService = new KasKeluarService();

// GET all
router.get('/', async (_req, res, next) => {
  try {
    const data = await kasKeluarService.getAll();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
});

// GET by ID
router.get('/:kode', async (req, res, next) => {
  try {
    const data = await kasKeluarService.getById(req.params.kode);
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
});

// CREATE
router.post('/', async (req, res, next) => {
  try {
    const validatedData = kasKeluarSchema.parse(req.body);
    const data = await kasKeluarService.create(validatedData);
    res.status(201).json({ success: true, data });
  } catch (error) {
    if (error instanceof ZodError) {
      return res.status(400).json({
        success: false,
        message: 'Validasi gagal',
        errors: error.errors.map(err => ({
          field: err.path.join('.'),
          message: err.message,
        })),
      });
    }
   return next(error);
  }
});

// UPDATE
router.put('/:kode', async (req, res, next) => {
  try {
    const data = await kasKeluarService.update(req.params.kode, req.body);
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
});

// DELETE
router.delete('/:kode', async (req, res, next) => {
  try {
    const data = await kasKeluarService.delete(req.params.kode);
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
});

export default router;
