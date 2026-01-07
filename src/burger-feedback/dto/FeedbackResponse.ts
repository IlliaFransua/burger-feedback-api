import z from "zod";
import type { IFeedback } from "../Feedback.js";

interface IFeedbackResponse {
  id: String;
  burgerId: Number;
  comment: String;
  createdAt: Date;
  updatedAt: Date;
}

const toFeedbackResponse = (feedback: IFeedback): IFeedbackResponse => {
  return {
    id: feedback._id.toString(),
    burgerId: feedback.burgerId,
    comment: feedback.comment,
    createdAt: feedback.createdAt,
    updatedAt: feedback.updatedAt,
  };
};

const toFeedbackResponses = (feedbacks: IFeedback[]): IFeedbackResponse[] => {
  return feedbacks.map((feedback) => {
    return {
      id: feedback._id.toString(),
      burgerId: feedback.burgerId,
      comment: feedback.comment,
      createdAt: feedback.createdAt,
      updatedAt: feedback.updatedAt,
    };
  });
};

export { type IFeedbackResponse, toFeedbackResponse, toFeedbackResponses };
