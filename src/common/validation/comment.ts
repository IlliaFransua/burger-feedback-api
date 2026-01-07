import z from "zod";

const commentSchema = z.string().trim().nonempty("Comment cannot be empty");

type Comment = z.infer<typeof commentSchema>;

export { type Comment, commentSchema };
