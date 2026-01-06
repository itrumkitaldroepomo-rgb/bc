import { Request, Response } from "express";
import { AuthService } from "../services/auth-service";

export const AuthController = {
  register: async (req: Request, res: Response) => {
    try {
      const result = await AuthService.register(req.body);
      res.json({ message: "Registered successfully", user: result });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  },

  login: async (req: Request, res: Response) => {
    try {
      const { kode, password } = req.body;
      const result = await AuthService.login(kode, password);
      res.json(result);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  },

  dashboard: async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.kode;
      const user = await AuthService.getProfile(userId);
      res.json({ message: "Welcome to dashboard", user });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  },

  logout: async (_req: Request, res: Response) => {
    // Logout di client side cukup hapus token
    res.json({ message: "Logout successful (client-side token delete)" });
  },
};
