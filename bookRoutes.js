const express = require("express");
const Book = require("../models/Book");
const auth = require("../middleware/auth");
const router = express.Router();

router.post("/", auth, async (req, res) => {
  const book = new Book(req.body);
  await book.save();
  res.json(book);
});

router.get("/", auth, async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

router.get("/:id", auth, async (req, res) => {
  const book = await Book.findById(req.params.id);
  res.json(book);
});

router.put("/:id", auth, async (req, res) => {
  const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(book);
});

router.delete("/:id", auth, async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.json({ message: "Book deleted" });
});

module.exports = router;
