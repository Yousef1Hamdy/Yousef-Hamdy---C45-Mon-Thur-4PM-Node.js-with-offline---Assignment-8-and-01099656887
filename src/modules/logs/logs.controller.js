import { Router } from "express";
import { insertLogs } from "./logs.service.js";

const router = Router();

router.post("/", async (req, res) => {
  const result = await insertLogs(req.body);

  res.status(201).json({ message: "Logs inserted successfully", result });
});


export default router;
