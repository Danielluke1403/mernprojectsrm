import express from "express";
import { Note } from "../models/notes.js";
import multer from "multer";
import fs from "fs";

const router = express.Router();

/* Multer */
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname),
});

const upload = multer({ storage });

/* CREATE */
router.post("/", upload.single("pdf"), async (req, res) => {
  const { title, subject, tags } = req.body;

  if (!title || !subject || !req.file) {
    return res.status(400).json({ message: "Missing fields" });
  }

  const newNote = {
    title,
    subject,
    tags: tags ? tags.split(",") : [],
    fileUrl: req.file.path.replace(/\\/g, "/"),
    fileName: req.file.originalname,
  };

  const note = await Note.create(newNote);
  res.status(201).json(note);
});

/* GET ALL */
router.get("/", async (req, res) => {
  const notes = await Note.find({});
  res.json(notes);
});

/* SEARCH */
router.get("/search/:text", async (req, res) => {
  const notes = await Note.find({
    title: { $regex: req.params.text, $options: "i" },
  });
  res.json(notes);
});

/* FILTER */
router.get("/tag/:tag", async (req, res) => {
  const notes = await Note.find({ tags: req.params.tag });
  res.json(notes);
});

/* GET BY ID */
router.get("/:id", async (req, res) => {
  const note = await Note.findById(req.params.id);
  if (!note) return res.status(404).json({ message: "Not found" });
  res.json(note);
});

/* UPDATE */
router.put("/:id", async (req, res) => {
  const { title, subject, tags } = req.body;

  const updated = await Note.findByIdAndUpdate(
    req.params.id,
    {
      title,
      subject,
      tags: tags ? tags.split(",") : [],
    },
    { new: true }
  );

  res.json(updated);
});

/* DELETE */
router.delete("/:id", async (req, res) => {
  const note = await Note.findById(req.params.id);

  if (!note) return res.status(404).json({ message: "Not found" });

  fs.unlink(note.fileUrl, (err) => {
    if (err) console.log(err);
  });

  await Note.findByIdAndDelete(req.params.id);

  res.json({ message: "Deleted" });
});

export default router;