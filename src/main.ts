import "dotenv/config";
import express from "express";
import type { Request, Response, NextFunction } from "express";
import { burgerFeedbackRouter } from "./burger-feedback/BurgerFeedbackRouter.js";
import mongoose from "mongoose";
import { config } from "dotenv";

config({ path: ".env" });

async function connectMongoDb() {
  const mongoUrl = process.env.MONGO_URL;

  if (!mongoUrl) {
    throw new Error("MongoDB url is undefined");
  }

  await mongoose.connect(mongoUrl);
}

await connectMongoDb();

const app = express();

app.use(express.json());

app.use("/api/burgers/feedbacks", burgerFeedbackRouter);

app.use((error: any, req: Request, res: Response, next: NextFunction) => {
  res.status(400).json(error.message);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export { app };
