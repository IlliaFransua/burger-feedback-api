import type { Document } from "mongoose";
import mongoose from "mongoose";

interface IFeedback extends Document {
  burgerId: number;
  comment: string;
  createdAt: Date;
  updatedAt: Date;
}

const feedbackSchema = new mongoose.Schema<IFeedback>(
  {
    burgerId: {
      type: Number,
      required: true,
    },
    comment: {
      type: String,
      required: true,
      trim: true,
      minLength: 1,
    },
  },
  { timestamps: true },
);

const FeedbackModel = mongoose.model<IFeedback>(
  "BurgerFeedback",
  feedbackSchema,
);

export { type IFeedback, FeedbackModel };
