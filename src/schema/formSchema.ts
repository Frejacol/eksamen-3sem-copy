import * as z from "zod";
export const contactSchema = z.object({
  name: z
    .string()
    .min(1, {
      message: "Input must not be empty",
    })
    .regex(/^[\p{L}' -]+$/u, {
      message: "Only use of letters, spaces, - and '",
    })
    .trim(),

  email: z.email({ message: "Invalid e-mail" }).trim(),

  content: z
    .string()
    .trim()
    .min(1, { message: "Input must not be empty" })
    .max(2000, "Max 2.000 signs"),
});
export type ContactForm = z.infer<typeof contactSchema>;

export const reserveTableSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "Input must not be empty" })
    .regex(/^[\p{L}' -]+$/u, "Only use of letters, spaces, - and '"),

  email: z.email({ message: "Invalid e-mail" }).trim(),

  eventId: z.number({ message: "Choose event" }),

  content: z.string().trim().max(2000, "Max 2.000 signs"),

  tablenumber: z
    .number({ message: "Choose a table" })
    .min(1, "Table number must be at least 1"),

  guests: z
    .number({ message: "Choose number of guests" })
    .min(1, "At least 1 guest")
    .max(8, "Max 8 guests"),

  phone: z
    .string()
    .trim()
    .regex(/^\d{8}$/, { message: "Phone number must be 8 digits" }),
});
export type BookForm = z.infer<typeof reserveTableSchema>;

export const commentSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "Input must not be empty" })
    .regex(/^[\p{L}' -]+$/u, "Only use of letters, spaces, - and '"),

  email: z.email({ message: "Invalid e-mail" }).trim(),

  content: z
    .string()
    .trim()
    .min(1, { message: "Input must not be empty" })
    .max(2000, "Max 2.000 signs"),
});

export const newsletterSchema = z.object({
  email: z.email({ message: "Enter a valid email" }).trim(),
});
