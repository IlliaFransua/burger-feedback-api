import type { BurgerId } from "../common/validation/burgerId.js";
import type { FeedbackCountResponse } from "./dto/FeedbackCountResponse.js";
import type { FeedbackCreateRequest } from "./dto/FeedbackCreateRequest.js";
import type { FindFeedbacksOptions } from "./dto/FindFeedbacksOptions.js";
import { FeedbackModel, type IFeedback } from "./Feedback.js";

const createFeedback = async (
  feedback: FeedbackCreateRequest,
): Promise<IFeedback> => {
  const newFeedback = new FeedbackModel(feedback);
  return await newFeedback.save();
};

const findAllFeedbacksByBurgerId = async ({
  burgerId,
  size = 10,
  from = 0,
}: FindFeedbacksOptions): Promise<IFeedback[]> => {
  return await FeedbackModel.find({ burgerId }).skip(from).limit(size);
};

const getFeedbackCountsByBurgerIds = async (
  burgerIds: BurgerId[],
): Promise<FeedbackCountResponse[]> => {
  const counts = await FeedbackModel.aggregate()
    .match({ burgerId: { $in: burgerIds } })
    .group({ _id: "$burgerId", count: { $sum: 1 } })
    .project({ _id: 0, burgerId: "$_id", count: 1 });

  const countsMap = new Map(
    counts.map((entity) => [entity.burgerId, entity.count]),
  );

  return burgerIds.map<FeedbackCountResponse>((id) => {
    return {
      burgerId: id,
      count: countsMap.get(id) || 0,
    };
  });
};

export const feedbackRepository = {
  createFeedback,
  findAllFeedbacksByBurgerId,
  getFeedbackCountsByBurgerIds,
};
