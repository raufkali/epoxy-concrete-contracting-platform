import { z } from "zod";

export const contactInquirySchema = z.object({
  fullName: z.string().min(2, "Full name is required").max(120),
  email: z.string().email("Valid email address is required"),
  phone: z.string().min(6, "Phone number is required").max(30),
  service: z.string().min(1, "Please select a service"),
  location: z.string().min(2, "Project location is required").max(160),
  estimatedSize: z.string().min(1, "Estimated size is required").max(80),
  description: z.string().min(10, "Please provide a brief project description").max(3000),
  locale: z.enum(["en", "ar"]).default("en"),
});

export type ContactInquiryInput = z.infer<typeof contactInquirySchema>;

export const mediaUploadRequestSchema = z.object({
  filename: z.string().min(1).max(255),
  contentType: z.string().min(1).max(120),
  size: z.number().positive().max(50 * 1024 * 1024), // max 50MB
  category: z.enum(["hero", "services", "projects", "about", "branding", "general"]).default("general"),
});

export const mediaMetadataSchema = z.object({
  key: z.string().min(1),
  url: z.string().url(),
  filename: z.string().min(1),
  mimeType: z.string().min(1),
  size: z.number().nonnegative(),
  category: z.enum(["hero", "services", "projects", "about", "branding", "general"]),
  alt: z.object({
    en: z.string().default(""),
    ar: z.string().default(""),
  }),
  caption: z
    .object({
      en: z.string().default(""),
      ar: z.string().default(""),
    })
    .optional(),
  focalPoint: z
    .object({
      x: z.number().min(0).max(100),
      y: z.number().min(0).max(100),
    })
    .optional(),
});
