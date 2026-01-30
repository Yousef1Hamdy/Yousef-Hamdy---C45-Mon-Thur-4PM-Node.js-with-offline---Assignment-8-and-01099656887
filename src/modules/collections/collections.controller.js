import { Router } from "express";
import { db } from "../../DB/connection.db.js";

const router = Router();
router.post("/books", async (req, res, next) => {
  await db.createCollection("books", {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: ["title"],
        properties: {
          title: {
            bsonType: "string",
            minLength: 2,
          },
        },
      },
    },
  });
  res.status(201).json({ message: "create collection  book", ok: 1 });
});

router.post("/authors", async (req, res) => {
  const { nationality, name } = req.body;
  if (!name || !nationality) {
    throw new Error("name and nationality are required", {
      cause: { status: 400 },
    });
  }
  const result = await db.collection("authors").insertOne({
    name,
    nationality,
  });

  res.status(201).json({ message: "create or insert authors", result });
});

router.post("/logs/capped", async (req, res) => {
  await db.createCollection("logs", {
    capped: true,
    size: 1024 * 1024,
  });
  res.status(201).json({ message: "create logs capped", ok: 1 });
});

router.post("/books/index", async (req, res) => {
  await db.collection("books").createIndex({ title: 1 });
  res.status(201).json({ message: "create index title" });
});
export default router;
