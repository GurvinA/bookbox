import { Router } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma.js";
import { validate } from "../lib/validate.js";
import { withUser, requireUser } from "../lib/auth.js";

const router = Router();

const NewReview = z.object({
  bookId: z.string().min(1),
  rating: z.number().int().min(0).max(5),
  text: z.string().max(2000).optional()
});

router.post("/", withUser, requireUser, validate(NewReview), async (req, res) => {
  const { bookId, rating, text } = (req as any).input;
  const user = (req as any).user;
  const book = await prisma.book.findUnique({ where: { id: bookId } });
  if (!book) return res.status(404).json({ error: "Book not found" });

  const review = await prisma.review.create({
    data: { bookId, rating, text, userId: user.id }
  });
  res.status(201).json(review);
});

export default router;
