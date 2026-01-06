import { Router } from "express";
import { penyesuaianService } from "@/services/keuangan/penyesuaian-service";

const router = Router();

// ✅ GET /api/penyesuaian
router.get("/", async (_req, res) => {
  try {
    const data = await penyesuaianService.getAll();
    res.json({ data });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ GET /api/penyesuaian/:kode
router.get("/:kode", async (_req, res) => {
  try { 
    const data = await penyesuaianService.getByKode(_req.params.kode);
    if (!data) return res.status(404).json({ message: "Data tidak ditemukan" });
   return res.json({ data });
  } catch (err: any) {
   return res.status(500).json({ error: err.message });
  }
});

// ✅ POST /api/penyesuaian
router.post("/", async (req, res) => {
  try {
    const data = await penyesuaianService.create(req.body);
    res.json({ message: "Data berhasil ditambahkan", data });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

// ✅ PUT /api/penyesuaian/:kode
router.put("/:kode", async (req, res) => {
  try {
    const data = await penyesuaianService.update(req.params.kode, req.body);
    res.json({ message: "Data berhasil diperbarui", data });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

// ✅ DELETE /api/penyesuaian/:kode
router.delete("/:kode", async (req, res) => {
  try {
    const data = await penyesuaianService.delete(req.params.kode);
    res.json({ message: "Data berhasil dihapus", data });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
