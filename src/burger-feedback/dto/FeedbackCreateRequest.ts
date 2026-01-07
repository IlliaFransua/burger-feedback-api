import z from "zod";
import { burgerIdSchema } from "../../common/validation/burgerId.js";
import { commentSchema } from "../../common/validation/comment.js";

const FeedbackCreateRequestSchema = z.object({
  burgerId: burgerIdSchema,
  comment: commentSchema,
});

type FeedbackCreateRequest = z.infer<typeof FeedbackCreateRequestSchema>;

export { FeedbackCreateRequestSchema, type FeedbackCreateRequest };
