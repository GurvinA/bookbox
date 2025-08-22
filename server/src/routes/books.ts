import { Router } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma.js";
import { validate } from "../lib/validate.js";

const router = Router();

router.get("/", async (_req, res) => {
  const books = await prisma.book.findMany({ orderBy: { createdAt: "desc" } });
  const withAvg = await Promise.all(books.map(async b => {
    const { _avg } = await prisma.review.aggregate({ where: { bookId: b.id }, _avg: { rating: true } });
    return { ...b, avgRating: _avg.rating ?? null };
  }));
  res.json(withAvg);
});

const NewBook = z.object({
  title: z.string().min(1),
  author: z.string().min(1),
  coverUrl: z.string().url().optional()
});
router.post("/", validate(NewBook), async (req, res) => {
  const book = await prisma.book.create({ data: (req as any).input });
  res.status(201).json(book);
});

router.get("/:id", async (req, res) => {
  const book = await prisma.book.findUnique({ where: { id: req.params.id } });
  if (!book) return res.status(404).json({ error: "Not found" });
  const reviews = await prisma.review.findMany({
    where: { bookId: book.id },
    orderBy: { createdAt: "desc" },
    include: { user: true }
  });
  res.json({ ...book, reviews });
});

router.get("/:id/reviews", async (req, res) => {
  const reviews = await prisma.review.findMany({
    where: { bookId: req.params.id },
    orderBy: { createdAt: "desc" },
    include: { user: true }
  });
  res.json(reviews);
});

export default router;
