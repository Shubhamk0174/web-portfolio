import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(80, "Please keep your name under 80 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(255, "Please keep your email under 255 characters."),
  company: z
    .string()
    .trim()
    .max(120, "Please keep your company name under 120 characters.")
    .default(""),
  projectType: z.string().trim().min(1, "Please choose a project type.").max(60),
  message: z
    .string()
    .trim()
    .min(20, "Please share at least 20 characters about your project.")
    .max(1500, "Please keep your message under 1,500 characters."),
  trap: z.string().max(0).default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;
