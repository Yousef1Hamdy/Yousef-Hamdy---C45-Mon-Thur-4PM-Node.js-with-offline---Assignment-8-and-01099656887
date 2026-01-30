import { db } from "../connection.db.js";

export const AuthorsModel = db.createCollection("authors", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["name"],
      required: ["nationality"],
      properties: {
        name: {
          bsonType: "string",
          minLength: 2,
        },
        nationality: {
          bsonType: "string",
          minLength: 2,
        },
      },
    },
  },
});
