import { Router } from "express";
import { withUser } from "../lib/auth.js";

const router = Router();
router.get("/me", withUser, (req, res) => res.json((req as any).user ?? null));
export default router;
