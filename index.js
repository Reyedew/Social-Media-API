import mongoose from "mongoose";
import dotenv from "dotenv";

import app from "./app.js";
dotenv.config();

const PORT = process.env.PORT;

const DB_URL = process.env.DB_URL;
try {
  await mongoose.connect(DB_URL);
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
} catch (e) {
  console.error(e.message);
}
