import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),

  email: z.email("Please enter a valid email address"),

  content: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters"),
});