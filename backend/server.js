import "dotenv/config";
import express from "express";
import cors from "cors";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { z } from "zod";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, "data", "db.json");
const PORT = Number(process.env.PORT || 4000);
const ADMIN_API_KEY = process.env.ADMIN_API_KEY || "";

const app = express();
app.use(express.json({ limit: "1mb" }));
app.use(
  cors({
    origin: (origin, cb) => {
      const allowed = (process.env.CORS_ORIGIN || "*").split(",").map((s) => s.trim());
      if (!origin || allowed.includes("*") || allowed.includes(origin)) return cb(null, true);
      return cb(new Error("Not allowed by CORS"));
    },
  }),
);

function readDb() {
  if (!fs.existsSync(DB_PATH)) {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    fs.writeFileSync(DB_PATH, JSON.stringify({ bookings: [], contacts: [], referrals: [] }, null, 2));
  }
  return JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
}

function writeDb(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

function requireAdmin(req, res, next) {
  const key = req.header("x-admin-key") || "";
  if (!ADMIN_API_KEY || key !== ADMIN_API_KEY) {
    return res.status(401).json({ error: "Unauthorized: valid x-admin-key header required" });
  }
  return next();
}

const bookingSchema = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z.string().trim().regex(/^[+\d][\d\s-]{7,15}$/, "Enter a valid mobile number"),
  address: z.string().trim().min(6).max(300),
  date: z.string().min(1),
  time: z.string().min(1),
  tests: z.string().trim().max(300).optional().default(""),
  message: z.string().trim().max(500).optional().default(""),
});

const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z.string().trim().regex(/^[+\d][\d\s-]{7,15}$/, "Enter a valid mobile number"),
  email: z.string().trim().email().max(150).optional().or(z.literal("")),
  message: z.string().trim().min(5).max(600),
});

const referralSchema = z.object({
  doctorName: z.string().trim().min(2).max(100),
  clinicName: z.string().trim().min(2).max(120).optional().default(""),
  phone: z.string().trim().regex(/^[+\d][\d\s-]{7,15}$/, "Enter a valid mobile number"),
  email: z.string().trim().email().max(150).optional().or(z.literal("")),
  message: z.string().trim().max(600).optional().default(""),
});

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "prime-pathology-backend", timestamp: new Date().toISOString() });
});

app.post("/api/bookings", (req, res) => {
  const parsed = bookingSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Validation failed", issues: parsed.error.issues });
  }
  const db = readDb();
  const id = `PPL-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
  const record = {
    id,
    ...parsed.data,
    status: "pending",
    reportStatus: "Sample not collected yet",
    reportUrl: null,
    createdAt: new Date().toISOString(),
  };
  db.bookings.unshift(record);
  writeDb(db);
  return res.status(201).json({ ok: true, bookingId: id, booking: record });
});

app.get("/api/bookings", requireAdmin, (_req, res) => {
  const db = readDb();
  res.json({ ok: true, count: db.bookings.length, bookings: db.bookings });
});

app.patch("/api/bookings/:id", requireAdmin, (req, res) => {
  const db = readDb();
  const idx = db.bookings.findIndex((b) => b.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Booking not found" });
  const allowedStatus = ["pending", "assigned", "collected", "completed", "cancelled"];
  if (req.body.status && !allowedStatus.includes(req.body.status)) {
    return res.status(400).json({ error: "Invalid status" });
  }
  db.bookings[idx] = {
    ...db.bookings[idx],
    ...(req.body.status ? { status: req.body.status } : {}),
    ...(req.body.reportStatus ? { reportStatus: String(req.body.reportStatus).slice(0, 200) } : {}),
    ...(req.body.reportUrl !== undefined ? { reportUrl: req.body.reportUrl } : {}),
    updatedAt: new Date().toISOString(),
  };
  writeDb(db);
  return res.json({ ok: true, booking: db.bookings[idx] });
});

app.get("/api/reports/lookup", (req, res) => {
  const bookingId = String(req.query.bookingId || "").trim().toUpperCase();
  const phone = String(req.query.phone || "").replace(/\D/g, "");
  if (!bookingId || phone.length < 10) {
    return res.status(400).json({ error: "Provide a valid Booking ID and 10-digit mobile number." });
  }
  const db = readDb();
  const match = db.bookings.find(
    (b) => b.id === bookingId && b.phone.replace(/\D/g, "").endsWith(phone.slice(-10)),
  );
  if (!match) {
    return res.status(404).json({ error: "No booking found for that ID and mobile number." });
  }
  return res.json({
    ok: true,
    bookingId: match.id,
    name: match.name,
    date: match.date,
    time: match.time,
    tests: match.tests,
    status: match.status,
    reportStatus: match.reportStatus,
    reportUrl: match.reportUrl,
  });
});

app.post("/api/contact", (req, res) => {
  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Validation failed", issues: parsed.error.issues });
  }
  const db = readDb();
  const id = `MSG-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
  const record = { id, ...parsed.data, createdAt: new Date().toISOString() };
  db.contacts.unshift(record);
  writeDb(db);
  return res.status(201).json({ ok: true, id });
});

app.get("/api/contact", requireAdmin, (_req, res) => {
  const db = readDb();
  res.json({ ok: true, count: db.contacts.length, contacts: db.contacts });
});

app.post("/api/doctor-referrals", (req, res) => {
  const parsed = referralSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Validation failed", issues: parsed.error.issues });
  }
  const db = readDb();
  const id = `REF-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
  const record = { id, ...parsed.data, createdAt: new Date().toISOString() };
  db.referrals.unshift(record);
  writeDb(db);
  return res.status(201).json({ ok: true, id });
});

app.get("/api/doctor-referrals", requireAdmin, (_req, res) => {
  const db = readDb();
  res.json({ ok: true, count: db.referrals.length, referrals: db.referrals });
});

app.listen(PORT, () => {
  console.log(`Prime Pathology API listening on http://localhost:${PORT}`);
});
