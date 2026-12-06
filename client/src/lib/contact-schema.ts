import { z } from "zod";

export const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must not exceed 100 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "Name can only contain letters, spaces, hyphens, and apostrophes"),
  email: z
    .string()
    .email("Please enter a valid email")
    .max(255, "Email must not exceed 255 characters"),
  phone: z
    .string()
    .min(8, "Please enter a valid phone number")
    .max(20, "Phone number must not exceed 20 characters")
    .regex(/^[0-9+\s()-]+$/, "Phone number can only contain numbers, +, -, (, ), and spaces"),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(2000, "Message must not exceed 2000 characters")
    .refine((val) => !/<script|javascript:|on\w+=/i.test(val), {
      message: "Message contains invalid content",
    }),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
