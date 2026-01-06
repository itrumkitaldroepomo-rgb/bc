import express from "express";
import { PosisiKeuanganService } from "@/services/keuangan/posisi-kuangan-service";
import db from "@/externals/db";

const router = express.Router();
router.get("/tanggal", async (_req, res) => {
  try {
    const min = await db.generalLeadge.findFirst({
      orderBy: { tgl: "asc" },
      select: { tgl: true },
    });
    const max = await db.generalLeadge.findFirst({
      orderBy: { tgl: "desc" },
      select: { tgl: true },
    });

    res.json({
      tglAwal: min?.tgl?.toISOString().split("T")[0] || "2024-01-01",
      tglAkhir: max?.tgl?.toISOString().split("T")[0] || "2025-12-31",
    });
  } catch (err) {
    res.status(500).json({ error: "Gagal ambil tanggal" });
  }
});

// GET list
router.get("/", async (req, res, next) => {
  try {
    const start = req.query.start ? new Date(req.query.start as string) : undefined;
    const end = req.query.end ? new Date(req.query.end as string) : undefined;
    const data = await PosisiKeuanganService.list(start, end);
    res.json({ data });
  } catch (err) {
    next(err);
  }
});

// GET detail
router.get("/:kode", async (req, res, next) => {
  try {
    const { kode } = req.params;
    const data = await PosisiKeuanganService.detail(kode);
    res.json({ data });
  } catch (err) {
    next(err);
  }
});

// POST create
router.post("/", async (req, res, next) => {
  try {
    const created = await PosisiKeuanganService.add(req.body);
    res.status(201).json({ data: created });
  } catch (err) {
    next(err);
  }
});

// PUT update
router.put("/:kode", async (req, res, next) => {
  try {
    const { kode } = req.params;
    const updated = await PosisiKeuanganService.edit(kode, req.body);
    res.json({ data: updated });
  } catch (err) {
    next(err);
  }
});

// DELETE
router.delete("/:kode", async (req, res, next) => {
  try {
    const { kode } = req.params;
    const deleted = await PosisiKeuanganService.remove(kode);
    res.json({ data: deleted });
  } catch (err) {
    next(err);
  }
});

export default router;
