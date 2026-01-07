import z from "zod";

const burgerIdSchema = z.coerce
  .number("BurgerId must be a number type")
  .positive("Burger Id must be a positive number");

type BurgerId = z.infer<typeof burgerIdSchema>;

export { burgerIdSchema, type BurgerId };
