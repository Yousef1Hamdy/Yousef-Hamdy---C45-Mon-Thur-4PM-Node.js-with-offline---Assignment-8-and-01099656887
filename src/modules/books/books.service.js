import { db } from "../../DB/connection.db.js";

export const addedBooks = async (inputs) => {
  try {
    const { title, author, year, genres } = inputs;
    const book = await db
      .collection("books")
      .insertOne({ title, author, year, genres });
    return book;
  } catch (error) {
    throw new Error(`Invalid inputs ${error.message}`, {
      cause: { status: 400 },
    });
  }
};

export const insertManyBooks = async (books) => {
  try {
    if (!Array.isArray(books) || books.length < 3) {
      throw new Error("At least 3 books are required", {
        cause: { status: 400 },
      });
    }
    const result = await db.collection("books").insertMany(books);
    return result;
  } catch (error) {
    throw new Error("Insert failed");
  }
};

export const updateFutureBook = async (year) => {
  try {
    if (!year || isNaN(year)) {
      throw new Error("Year must be a valid number ", {
        cause: { status: 400 },
      });
    }
    const result = await db
      .collection("books")
      .updateOne({ title: "Future" }, { $set: { year: Number(year) } });

    if (result.matchedCount === 0) {
      throw new Error("Book not found");
    }

    return result;
  } catch (error) {
    throw error;
  }
};

export const getBookByTitle = async (params) => {
  try {
    const { title } = params;
    if (!title || title.length < 3) {
      throw new Error("Title must be a string with at least 3 characters ", {
        cause: { status: 400 },
      });
    }

    const book = await db.collection("books").findOne({ title });
    return book;
  } catch (error) {
    throw error;
  }
};

export const getBooksByYearRange = async (from, to) => {
  try {
    if (!from || !to || isNaN(from) || isNaN(to)) {
      throw new Error(" Invalid year range ", {
        cause: { status: 400 },
      });
    }

    const books = await db
      .collection("books")
      .find({ year: { $gte: Number(from), $lte: Number(to) } })
      .toArray();

    return books;
  } catch (error) {
    throw error;
  }
};

export const getBooksByGenre = async (genre) => {
  try {
    if (!genre || genre.length < 3) {
      throw new Error("Genre must be a string with at least 3 characters ", {
        cause: { status: 400 },
      });
    }

    const books = await db
      .collection("books")
      .find({ genres: genre })
      .toArray();
    return books;
  } catch (error) {
    throw error;
  }
};

export const skipAndLimitBooks = async () => {
  try {
    const books = await db
      .collection("books")
      .find({})
      .sort({ year: 1 })
      .skip(2)
      .limit(3)
      .toArray();

    return books;
  } catch (error) {
    console.error("Error in skipAndLimitBooks:", error.message);
    throw error;
  }
};

export const getIntegerYear = async () => {
  try {
    const books = await db
      .collection("books")
      .find({ year: { $type: "int" } })
      .toArray();

    return books;
  } catch (error) {
    throw new Error("Error fetching books");
  }
};

export const getBooksExcludeGenres = async () => {
  try {
    const books = await db
      .collection("books")
      .find({ genres: { $nin: ["Science Fiction", "Horror"] } })
      .toArray();

    return books;
  } catch (error) {
    throw new Error("Error fetching books");
  }
};

export const deleteBooksBeforeYear = async (yearLimit) => {
  try {
    if (!yearLimit || isNaN(yearLimit)) {
      throw new Error("Year limit must be a valid number", {
        cause: { status: 400 },
      });
    }

    const books = await db
      .collection("books")
      .deleteMany({ year: { $lt: yearLimit } });

    return books;
  } catch (error) {
    throw error;
  }
};

export const aggregateBooks1 = async (yearLimit) => {
  try {
    if (!yearLimit || isNaN(yearLimit)) {
      throw new Error("Year limit must be a valid number", {
        cause: { status: 400 },
      });
    }

    const books = await db
      .collection("books")
      .aggregate([
        { $match: { year: { $gt: yearLimit } } },
        { $sort: { year: -1 } },
      ])
      .toArray();

    return books;
  } catch (error) {
    throw error;
  }
};

export const aggregateBooks2 = async (yearLimit) => {
  try {
    if (!yearLimit || isNaN(yearLimit)) {
      throw new Error("Year limit must be a valid number", {
        cause: { status: 400 },
      });
    }

    const books = await db
      .collection("books")
      .aggregate([
        { $match: { year: { $gt: yearLimit } } },
        { $project: { _id: 0, title: 1, author: 1, year: 1 } },
      ])
      .toArray();

    return books;
  } catch (error) {
    throw error;
  }
};

export const aggregateBooks3 = async () => {
  try {
    const books = await db
      .collection("books")
      .aggregate([
        { $unwind: "$genres" },
        { $project: { _id: 0, title: 1, genres: 1 } },
      ])
      .toArray();

    return books;
  } catch (error) {
    throw error;
  }
};

export const aggregateBooks4 = async () => {
  try {
    const books = await db
      .collection("logs")
      .aggregate([
        {
          $lookup: {
            from: "books",
            localField: "book_id",
            foreignField: "_id",
            as: "book_details",
          },
        },
       
        {
          $project: {
            _id: 0,
            action: 1,
            "book_details.title": 1,
            "book_details.author": 1,
            "book_details.year": 1,
          },
        },
      ])
      .toArray();

    return books;
  } catch (error) {
    throw error;
  }
};
