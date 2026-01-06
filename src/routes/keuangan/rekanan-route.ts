import express, { Request, Response } from "express";
import { RekananService } from "../../services/keuangan/rekanan-service";

const router = express.Router();
const service = new RekananService();

// GET /rekanan
router.get("/", async (_req: Request, res: Response) => {
  const data = await service.getAll();
  return res.json(data);
});

// GET /rekanan/:kode
router.get("/:kode", async (req: Request, res: Response) => {
  const { kode } = req.params;
  const data = await service.getById(kode);
  if (!data) return res.status(404).json({ message: "Not found" });
  return res.json(data);
});

// POST /rekanan
router.post("/", async (req: Request, res: Response) => {
  const newRekanan = req.body;
  const created = await service.create(newRekanan);
  return res.status(201).json(created);
});

// PUT /rekanan/:kode
router.put("/:kode", async (req: Request, res: Response) => {
  const { kode } = req.params;
  const updated = await service.update(kode, req.body);
  return res.json(updated);
});

// DELETE /rekanan/:kode
router.delete("/:kode", async (req: Request, res: Response) => {
  const { kode } = req.params;
  const deleted = await service.delete(kode);
  return res.json(deleted);
});

export default router;
