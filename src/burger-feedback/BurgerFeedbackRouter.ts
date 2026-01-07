import { Router } from "express";
import { feedbackService } from "./BurgerFeedbackService.js";
import { FeedbackCreateRequestSchema } from "./dto/FeedbackCreateRequest.js";
import { FindFeedbacksOptionsSchema } from "./dto/FindFeedbacksOptions.js";
import { FeedbackCountsRequestSchema } from "./dto/FeedbackCountsRequest.js";

const burgerFeedbackRouter = Router();

burgerFeedbackRouter.post("/", async (req, res, next) => {
  try {
    const newBurgerFeedback = FeedbackCreateRequestSchema.parse(req.body);

    const createdFeedback =
      await feedbackService.createFeedback(newBurgerFeedback);

    return res.status(201).json(createdFeedback);
  } catch (e) {
    next(e);
  }
});

burgerFeedbackRouter.get("/", async (req, res, next) => {
  try {
    const filterOptions = FindFeedbacksOptionsSchema.parse(req.query);

    const foundBurgerFeedback =
      await feedbackService.findAllFeedbacksByBurgerId(filterOptions);

    return res.json(foundBurgerFeedback);
  } catch (e) {
    next(e);
  }
});

burgerFeedbackRouter.post("/_counts", async (req, res, next) => {
  try {
    const burgerIds = FeedbackCountsRequestSchema.parse(req.body).burgerIds;

    const burgerFeedbacksCount =
      await feedbackService.getFeedbackCountByBurgerIds(burgerIds);

    return res.json(burgerFeedbacksCount);
  } catch (e) {
    next(e);
  }
});

export { burgerFeedbackRouter };
