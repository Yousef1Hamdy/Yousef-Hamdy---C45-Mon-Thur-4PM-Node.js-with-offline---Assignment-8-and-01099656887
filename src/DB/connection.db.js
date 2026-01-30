import { MongoClient } from "mongodb";
import { DB_NAME, DB_URI } from "../../config/config.service.js";

const client = new MongoClient(DB_URI);
export const db = client.db(DB_NAME)
export const authenticationDB = async () => {
  try {
    await client.connect();
    console.log("Database Connected");
  } catch (error) {
    console.log(`Fail to connected on database ${error}`);
  }
};
