import { Router } from "express";
import { trialBalanceService } from "@/services/keuangan/trial-balance-service";

const router = Router();

// 🔹 GET semua TrialBalance
router.get("/", async (_req, res) => {
  try {
    const data = await trialBalanceService.getAll();
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// 🔹 GET TrialBalance by kode
router.get("/:kode", async (req, res) => {
  try {
    const data = await trialBalanceService.getByKode(req.params.kode);
    res.json(data);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
});

// 🔹 POST TrialBalance baru
router.post("/", async (req, res) => {
  try {
    const data = await trialBalanceService.create(req.body);
    res.status(201).json(data);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

// 🔹 PUT Update TrialBalance
router.put("/:kode", async (req, res) => {
  try {
    const data = await trialBalanceService.update(req.params.kode, req.body);
    res.json(data);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

// 🔹 DELETE TrialBalance
router.delete("/:kode", async (req, res) => {
  try {
    const data = await trialBalanceService.delete(req.params.kode);
    res.json({ message: "TrialBalance berhasil dihapus", data });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

// 🔹 POST Initialize TrialBalance dari semua COA
router.post("/initialize", async (_req, res) => {
  try {
    const data = await trialBalanceService.initializeAll();
    res.status(201).json({
      message: "TrialBalance berhasil diinisialisasi dari semua COA",
      count: data.length,
      data,
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
