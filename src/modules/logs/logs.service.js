import { ObjectId } from "mongodb";
import { db } from "../../DB/connection.db.js";

export const insertLogs = async (inputs) => {
  try {
    const { book_id, action } = inputs;
    if (!book_id || !action) {
      throw new Error("book_id and action are required", {
        cause: { status: 400 },
      });
    }

    if (!ObjectId.isValid(book_id)) {
      throw new Error("Invalid book_id format");
    }

    const logs = await db
      .collection("logs")
      .insertOne({
        book_id: new ObjectId(book_id),
        action,
        createdAt: new Date(),
      });
    return logs;
  } catch (error) {
    throw error;
    // throw new Error(`Insert failed | ${error.message}`);
  }
};
