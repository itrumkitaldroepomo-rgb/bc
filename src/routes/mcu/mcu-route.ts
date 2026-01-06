import { Router } from 'express';
import { PendaftaranMCUService } from '@/services/mcu/mcu-service';

const router = Router();
const service = new PendaftaranMCUService();

// GET all
router.get('/', async (_req, res) => {
  try {
    const result = await service.getAllMCU();
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET by kode
router.get('/:kode', async (req, res) => {
  try {
    const result = await service.getMCUByKode(req.params.kode);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// POST create full registration
router.post('/', async (_req, res) => {
  try {
    const { pasien, regData, mcuData } = _req.body;

    if (!pasien || !regData || !mcuData) {
      return res.status(400).json({
        error: 'Body harus berisi pasien, regData, dan mcuData'
      });
    }

    const result = await service.registerMCU(pasien, regData, mcuData);
    return res.json(result);
  } catch (error: any) {
    console.error(error);
    return res.status(400).json({ error: error.message });
  }
});

// PUT update MCU
router.put('/:kode', async (req, res) => {
  try {
    const result = await service.updateMCU(req.params.kode, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE MCU
router.delete('/:kode', async (req, res) => {
  try {
    const result = await service.deleteMCU(req.params.kode);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
