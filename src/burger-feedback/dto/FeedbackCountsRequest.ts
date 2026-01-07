import z from "zod";
import { burgerIdSchema } from "../../common/validation/burgerId.js";

const FeedbackCountsRequestSchema = z.object({
  burgerIds: z
    .array(burgerIdSchema)
    .min(1, "Array cannot be empty")
    .max(50, "Too many Ids"),
});

type FeedbackCountsRequest = z.infer<typeof FeedbackCountsRequestSchema>;

export { type FeedbackCountsRequest, FeedbackCountsRequestSchema };
