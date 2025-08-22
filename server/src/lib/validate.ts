import { ZodSchema } from "zod";
import { RequestHandler } from "express";

export const validate = (schema: ZodSchema): RequestHandler => (req, res, next) => {
  const data = ["POST","PUT","PATCH"].includes(req.method) ? req.body : req.query;
  const parsed = schema.safeParse(data);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
  (req as any).input = parsed.data;
  next();
};
