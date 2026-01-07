import express from "express";
import type { Request, Response, NextFunction } from "express";
import { burgerFeedbackRouter } from "./burger-feedback/BurgerFeedbackRouter.js";

const app = express();
app.use(express.json());
app.use("/api/burgers/feedbacks", burgerFeedbackRouter);

app.use((error: any, req: Request, res: Response, next: NextFunction) => {
  res.status(400).json(error.message);
});

export { app };
