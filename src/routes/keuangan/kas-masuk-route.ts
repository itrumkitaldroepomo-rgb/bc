// routes/kasmasuk-route.ts
import express from "express";
import { kasMasukService } from "@/services/keuangan/kas-masuk-service";
import { KasMasukCreateDTO, KasMasukUpdateDTO } from "@/models/http/keuangan/kas-masuk-model";

const router = express.Router();

// placeholder auth middleware - ganti dengan middleware JWT Anda
const authMiddleware = (_req: any, _res: any, next: any) => {
  // contoh: jika menggunakan JWT, validasi token di sini
  next();
};

router.use(authMiddleware);

// GET all
router.get("/", async (_req, res) => {
  try {
    const data = await kasMasukService.getAll();
    res.json({ success: true, data });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message || "Server error" });
  }
});

// GET by kode
router.get("/:kode", async (_req, res) => {
  try {
    const data = await kasMasukService.getByKode(_req.params.kode);
    if (!data) return res.status(404).json({ success: false, message: "Not found" });
   return  res.json({ success: true, data });
  } catch (err: any) {
   return  res.status(500).json({ success: false, message: err.message || "Server error" });
  }
});

// POST create
router.post("/", async (req, res) => {
  try {
    const payload = req.body as KasMasukCreateDTO;
    const created = await kasMasukService.create(payload);
    res.status(201).json({ success: true, data: created });
  } catch (err: any) {
    res.status(400).json({ success: false, message: err.message || "Bad request" });
  }
});

// PUT update
router.put("/:kode", async (req, res) => {
  try {
    const payload = req.body as KasMasukUpdateDTO;
    const updated = await kasMasukService.update(req.params.kode, payload);
    res.json({ success: true, data: updated });
  } catch (err: any) {
    res.status(400).json({ success: false, message: err.message || "Bad request" });
  }
});

// DELETE
router.delete("/:kode", async (req, res) => {
  try {
    const deleted = await kasMasukService.delete(req.params.kode);
    res.json({ success: true, data: deleted });
  } catch (err: any) {
    res.status(400).json({ success: false, message: err.message || "Bad request" });
  }
});

export default router;
