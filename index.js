import express from "express";
import cors from "cors";
import multer from "multer";
import { v4 as uuidv4 } from "uuid";

const app = express();

app.get("/", function (req, res) {
  res.json({ message: "Hello from my side" });
});
app.listen(8080, () => {
  console.log("App listenin at 8080");
});
