import z, { number } from "zod";
import { burgerIdSchema } from "../../common/validation/burgerId.js";

const FindFeedbacksOptionsSchema = z.object({
  burgerId: burgerIdSchema,

  size: z.coerce.number().positive().optional(),

  from: z.coerce.number().nonnegative().optional(),
});

type FindFeedbacksOptions = z.infer<typeof FindFeedbacksOptionsSchema>;

export { type FindFeedbacksOptions, FindFeedbacksOptionsSchema };
