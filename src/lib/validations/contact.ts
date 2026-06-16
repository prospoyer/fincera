import { z } from "zod";

export const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, "Please enter your full name.")
    .max(100, "Name is too long."),
  email: z.string().email("Please enter a valid email address."),
  company: z
    .string()
    .min(1, "Company name is required.")
    .max(120, "Company name is too long."),
  phone: z
    .string()
    .optional()
    .refine(
      (value) => !value || /^[\d\s()+-]{7,20}$/.test(value),
      "Please enter a valid phone number."
    ),
  service: z.enum([
    "bookkeeping",
    "accounts-payable",
    "accounts-receivable",
    "fractional-cfo",
    "payroll",
    "not-sure",
  ]),
  message: z
    .string()
    .min(10, "Tell us a bit more about your needs (at least 10 characters).")
    .max(2000, "Message is too long."),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
