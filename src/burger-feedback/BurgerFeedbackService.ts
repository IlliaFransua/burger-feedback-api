import type { BurgerId } from "../common/validation/burgerId.js";
import type { FeedbackCountResponse } from "./dto/FeedbackCountResponse.js";
import { type FeedbackCreateRequest } from "./dto/FeedbackCreateRequest.js";
import {
  toFeedbackResponse,
  toFeedbackResponses,
  type IFeedbackResponse,
} from "./dto/FeedbackResponse.js";
import type { FindFeedbacksOptions } from "./dto/FindFeedbacksOptions.js";
import { feedbackRepository } from "./BurgerFeedbackRepository.js";

const createFeedback = async (
  feedback: FeedbackCreateRequest,
): Promise<IFeedbackResponse> => {
  const createdFeedback = await feedbackRepository.createFeedback(feedback);

  return toFeedbackResponse(createdFeedback);
};

const findAllFeedbacksByBurgerId = async (
  options: FindFeedbacksOptions,
): Promise<IFeedbackResponse[]> => {
  const foundFeedbacks =
    await feedbackRepository.findAllFeedbacksByBurgerId(options);

  return toFeedbackResponses(foundFeedbacks);
};

const getFeedbackCountByBurgerIds = async (
  burgerIds: BurgerId[],
): Promise<FeedbackCountResponse[]> => {
  return await feedbackRepository.getFeedbackCountsByBurgerIds(burgerIds);
};

export const feedbackService = {
  createFeedback,
  findAllFeedbacksByBurgerId,
  getFeedbackCountByBurgerIds,
};
