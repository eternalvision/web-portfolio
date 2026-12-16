import { z } from "zod";

export const OPPORTUNITY_VALUES = [
  "full_time",
  "contract",
  "tech_lead",
  "consulting",
  "other",
] as const;
export type Opportunity = (typeof OPPORTUNITY_VALUES)[number];

export interface ContactMessages {
  name: string;
  email: string;
  emailRequired: string;
  opportunity: string;
  message: string;
}

export const createContactSchema = (m: ContactMessages) =>
  z.object({
    name: z.string().trim().min(2, m.name).max(80, m.name),
    email: z
      .string()
      .trim()
      .min(1, m.emailRequired)
      .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, m.email),
    company: z.string().trim().max(120).optional().or(z.literal("")),
    opportunity: z.enum(OPPORTUNITY_VALUES, { message: m.opportunity }),
    message: z.string().trim().min(10, m.message).max(4000),
    website: z.string().max(0).optional(),
  });

export type ContactInput = z.infer<ReturnType<typeof createContactSchema>>;

const serverMessages: ContactMessages = {
  name: "Invalid name",
  email: "Invalid email",
  emailRequired: "Email required",
  opportunity: "Invalid opportunity",
  message: "Message too short",
};

export const contactSchema = createContactSchema(serverMessages);
