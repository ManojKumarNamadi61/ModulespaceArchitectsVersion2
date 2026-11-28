import { z } from "zod";

export const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(100),
  email: z.string().trim().email("Please enter a valid email address").max(255),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a contact number")
    .max(20)
    .regex(/^[+\d\s()-]+$/, "Use digits, spaces and + ( ) - only"),
  projectType: z.string().min(1, "Please select a project type"),
  projectLocation: z.string().trim().min(2, "Please enter the project location").max(150),
  message: z.string().trim().min(20, "Please describe the project in a few sentences").max(2000),
  budget: z.string().trim().max(100).optional().or(z.literal("")),
  timeline: z.string().trim().max(100).optional().or(z.literal("")),
});

export type Enquiry = z.infer<typeof enquirySchema>;
