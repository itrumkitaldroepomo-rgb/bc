// src/routes/Coa.route.ts
import express from "express";
import { CoaService } from "../../services/keuangan/coa-service";
import { PosLaporan, PosSaldo } from "@prisma/client";

const router = express.Router();

/**
 * Create
 * POST /coa
 */
router.post("/", async (req, res) => {
  try {
    const body = req.body;
    const required = ["kd_coa", "kategori_1", "kategori_2", "nama_akun", "possaldo", "poslaporan"];
    for (const k of required) {
      if (body[k] === undefined) {
        return res.status(400).json({ error: `${k} is required` });
      }
    }

    if (!Object.values(PosSaldo).includes(body.possaldo)) {
      return res.status(400).json({ error: `possaldo must be one of ${Object.values(PosSaldo).join(",")}` });
    }

    if (!Object.values(PosLaporan).includes(body.poslaporan)) {
      return res.status(400).json({ error: `poslaporan must be one of ${Object.values(PosLaporan).join(",")}` });
    }

    const created = await CoaService.createCoa(body);
    return res.status(201).json(created); 
  } catch (err: any) {
    return res.status(400).json({ error: err.message || "Create failed" }); // ✅ TAMBAHKAN return
  }
});

/**
 * Read all (optional query ?withDeleted=true)
 * GET /coa
 */
router.get("/", async (req, res) => {
  try {
    const includeDeleted = req.query.withDeleted === "true";
    const rows = await CoaService.getAll(includeDeleted);
    res.json(rows);
  } catch (err: any) {
    res.status(500).json({ error: err.message || "Failed to fetch" });
  }
});

/**
 * Read by id
 * GET /coa/:kd_coa
 */
router.get("/:kd_coa", async (req, res) => {
  try {
    const { kd_coa } = req.params;
    const row = await CoaService.getById(kd_coa);
    res.json(row);
  } catch (err: any) {
    res.status(404).json({ error: err.message || "Not found" });
  }
});

/**
 * Update
 * PUT /coa/:kd_coa
 */
router.put("/:kd_coa", async (req, res) => {
  try {
    const { kd_coa } = req.params;
    const payload = req.body;

    if (payload.kd_coa && payload.kd_coa !== kd_coa) {
      return res.status(400).json({ error: "Cannot change kd_coa" });
    }

    if (payload.possaldo && !Object.values(PosSaldo).includes(payload.possaldo)) {
      return res.status(400).json({ error: `possaldo must be one of ${Object.values(PosSaldo).join(",")}` });
    }

    if (payload.poslaporan && !Object.values(PosLaporan).includes(payload.poslaporan)) {
      return res.status(400).json({ error: `poslaporan must be one of ${Object.values(PosLaporan).join(",")}` });
    }

    const updated = await CoaService.updateCoa(kd_coa, payload);
    return res.json(updated); 
  } catch (err: any) {
    return res.status(400).json({ error: err.message || "Update failed" }); // ✅ TAMBAHKAN return
  }
});

/**
 * Soft delete
 * DELETE /coa/:kd_coa
 */
router.delete("/:kd_coa", async (req, res) => {
  try {
    const { kd_coa } = req.params;
    const result = await CoaService.deleteCoaSoft(kd_coa);
    res.json({ message: "soft deleted", result });
  } catch (err: any) {
    res.status(400).json({ error: err.message || "Delete failed" });
  }
});

/**
 * Hard delete
 * DELETE /coa/:kd_coa/hard
 */
router.delete("/:kd_coa/hard", async (req, res) => {
  try {
    const { kd_coa } = req.params;
    const result = await CoaService.deleteCoaHard(kd_coa);
    res.json({ message: "hard deleted", result });
  } catch (err: any) {
    res.status(400).json({ error: err.message || "Hard delete failed" });
  }
});

/**
 * Restore soft-deleted
 * POST /coa/:kd_coa/restore
 */
router.post("/:kd_coa/restore", async (req, res) => {
  try {
    const { kd_coa } = req.params;
    const result = await CoaService.restoreCoa(kd_coa);
    res.json({ message: "restored", result });
  } catch (err: any) {
    res.status(400).json({ error: err.message || "Restore failed" });
  }
});

export default router;
