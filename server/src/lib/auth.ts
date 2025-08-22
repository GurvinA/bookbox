import { RequestHandler } from "express";
import { prisma } from "./prisma.js";

export const withUser: RequestHandler = async (req, _res, next) => {
  const uid = (req as any).cookies?.uid as string | undefined;
  (req as any).user = uid ? await prisma.user.findUnique({ where: { id: uid } }) : null;
  next();
};

export const requireUser: RequestHandler = (req, res, next) => {
  if (!(req as any).user) return res.status(401).json({ error: "Not signed in" });
  next();
};
