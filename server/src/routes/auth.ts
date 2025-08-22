import { Router } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma.js";
import { validate } from "../lib/validate.js";

const router = Router();
const SignIn = z.object({ displayName: z.string().min(2).max(40) });

router.post("/sign-in", validate(SignIn), async (req, res) => {
  const { displayName } = (req as any).input;
  let user = await prisma.user.findUnique({ where: { displayName } });
  if (!user) user = await prisma.user.create({ data: { displayName } });
  res.cookie("uid", user.id, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.PROD === "true"
  });
  res.status(200).json(user);
});

export default router;
