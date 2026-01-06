import { Router, Request, Response } from "express";
import { programKerjaService } from "../../services/keuangan/program-kerja-service";
import { ProgramKerjaDTO } from "../../models/http/keuangan/program-kerja-model";

const router = Router();

/**
 * Create ProgramKerja
 * POST /api/program-kerja
 * body: { kode, nama_program, keterangan }
 */
router.post("/", async (req: Request, res: Response) => {
  const data: ProgramKerjaDTO = req.body;
  if (!data.kode || !data.nama_program) {
    return res.status(400).json({ message: "kode and nama_program required" });
  }
  try {
    const created = await programKerjaService.create(data);
   return res.status(201).json(created);
  } catch (err: any) {
    // possible unique constraint error or others
   return res.status(500).json({ message: err.message || "Server error" });
  }
});

/**
 * GET all
 */
router.get("/", async (_req: Request, res: Response) => {
  const list = await programKerjaService.list();
 return res.json(list);
});

/**
 * GET by id
 */
router.get("/:kode", async (req: Request, res: Response) => {
  const { kode } = req.params;
  const item = await programKerjaService.get(kode);
  if (!item) return res.status(404).json({ message: "Not found" });
 return res.json(item);
});

/**
 * PUT update
 */
router.put("/:kode", async (req: Request, res: Response) => {
  const { kode } = req.params;
  const data: Partial<ProgramKerjaDTO> = req.body;
  try {
    const updated = await programKerjaService.update(kode, data);
  return  res.json(updated);
  } catch (err: any) {
  return  res.status(500).json({ message: err.message || "Server error" });
  }
});

/**
 * DELETE (soft delete)
 */
router.delete("/:kode", async (req: Request, res: Response) => {
  const { kode } = req.params;
  try {
    const deleted = await programKerjaService.remove(kode);
   return res.json({ message: "Soft deleted", data: deleted });
  } catch (err: any) {
   return res.status(500).json({ message: err.message || "Server error" });
  }
});

export default router;
