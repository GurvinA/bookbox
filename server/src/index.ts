import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import auth from "./routes/auth.js";
import users from "./routes/users.js";
import books from "./routes/books.js";
import reviews from "./routes/reviews.js";

const app = express();
app.use(cookieParser());
app.use(express.json());
app.use(cors({
  origin: (process.env.CORS_ORIGIN ?? "").split(",").filter(Boolean),
  credentials: true
}));

app.get("/api/health", (_req, res) => res.json({ ok: true }));
app.use("/api/auth", auth);
app.use("/api/users", users);
app.use("/api/books", books);
app.use("/api/reviews", reviews);

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`API running on :${PORT}`));
