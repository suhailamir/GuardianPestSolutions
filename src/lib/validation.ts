import { z } from "zod";

export const bookingSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Enter a valid email address"),
  phone: z
    .string()
    .min(10, "Enter a valid phone number")
    .regex(/^[0-9+()\-\s]+$/, "Enter a valid phone number"),
  address: z.string().min(5, "Enter your service address"),
  city: z.string().min(2, "Enter your city"),
  zip: z.string().min(5, "Enter your ZIP code"),
  serviceSlug: z.string(),
  preferredDate: z.string().min(1, "Select a preferred date"),
  preferredWindow: z.string().min(1, "Select a time window"),
  additionalNotes: z.string().optional(),
  allowSms: z.boolean().optional().default(false),
});

export type BookingFormValues = z.infer<typeof bookingSchema>;

export const assistantMessageSchema = z.object({
  messages: z.array(
    z.object({
      role: z.union([z.literal("user"), z.literal("assistant"), z.literal("system")]),
      content: z.string(),
    }),
  ),
  image: z
    .object({
      base64: z.string().min(10),
      mimeType: z.string().min(3),
    })
    .optional(),
});

export type AssistantMessagePayload = z.infer<typeof assistantMessageSchema>;
