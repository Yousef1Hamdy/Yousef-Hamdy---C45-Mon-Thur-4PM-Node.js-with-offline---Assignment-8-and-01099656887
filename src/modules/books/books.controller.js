import { Router } from "express";
import {
  addedBooks,
  aggregateBooks2,
  aggregateBooks1,
  deleteBooksBeforeYear,
  getBookByTitle,
  getBooksByGenre,
  getBooksByYearRange,
  getBooksExcludeGenres,
  getIntegerYear,
  insertManyBooks,
  skipAndLimitBooks,
  updateFutureBook,
  aggregateBooks3,
  aggregateBooks4,
} from "./books.service.js";
import { db } from "../../DB/connection.db.js";

const router = Router();

router.post("/", async (req, res, next) => {
  const result = await addedBooks(req.body);

  res.status(201).json({ message: "add book", result });
});

router.post("/batch", async (req, res) => {
  console.log(req.body);
  const result = await insertManyBooks(req.body);
  res.status(201).json({ message: "Books inserted successfully", result });
});

router.patch("/Future", async (req, res) => {
  const result = await updateFutureBook(req.body.year);
  res.status(200).json({ message: "Update year", result });
});

router.get("/title", async (req, res) => {
  const result = await getBookByTitle(req.query);
  res.status(200).json({ message: "Get Book", result });
});

router.get("/year", async (req, res) => {
  const { from, to } = req.query;
  const result = await getBooksByYearRange(from, to);

  res
    .status(200)
    .json({ message: ` books published between ${from} and ${to} `, result });
});

router.get("/genre", async (req, res) => {
  const { genre } = req.query;
  const result = await getBooksByGenre(genre);

  res
    .status(200)
    .json({ message: `Get Books that contains genre ${genre}`, result });
});

router.get("/skip-limit", async (req, res) => {
  const result = await skipAndLimitBooks();
  res.status(200).json({
    message: `Skip the first two books, limit the results to the next three`,
    result,
  });
});

router.get("/year-integer", async (req, res) => {
  const result = await getIntegerYear();

  res.status(200).json({ message: "Select Year integer", result });
});

router.get("/exclude-genres", async (req, res) => {
  const result = await getBooksExcludeGenres();

  res.status(200).json({ message: "Select books exclude genres ", result });
});

router.delete("/before-year", async (req, res) => {
  const { year } = req.query;
  const result = await deleteBooksBeforeYear(Number(year));
  res
    .status(200)
    .json({ message: ` Books published before ${year} are Deleted  `, result });
});

router.get("/aggregate1", async (req, res) => {
  const { year } = req.query;
  const result = await aggregateBooks1(Number(year));
  res.status(200).json({
    message: ` Books published after ${year} and sort descending  `,
    result,
  });
});
router.get("/aggregate2", async (req, res) => {
  const { year } = req.query;
  const result = await aggregateBooks2(Number(year));
  res.status(200).json({
    message: ` Books published after ${year} and sort descending  `,
    result,
  });
});

router.get("/aggregate3", async (req, res) => {
  const result = await aggregateBooks3();
  res.status(200).json({
    message: ` Books unwind  `,
    result,
  });
});


router.get("/aggregate4", async (req, res) => {
  const result = await aggregateBooks4();
  res.status(200).json({
    message: ` aggregate 4  `,
    result,
  });
});

export default router;
