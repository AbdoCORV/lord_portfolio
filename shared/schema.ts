import { z } from "zod";

export const centerSchema = z.object({
  id: z.number(),
  name: z.string(),
  location: z.string(),
  level: z.enum(["middle", "high"]),
});

export const testimonialSchema = z.object({
  id: z.number(),
  studentName: z.string(),
  content: z.string(),
  rating: z.number().min(1).max(5),
});

export const teacherInfoSchema = z.object({
  name: z.string(),
  subject: z.string(),
  targetLevels: z.array(z.string()),
  bio: z.string(),
  welcomeMessage: z.string(),
  imageUrl: z.string(),
  videoUrl: z.string(),
});

export const contactInfoSchema = z.object({
  phone1: z.string(),
  phone2: z.string(),
  youtube: z.string(),
  facebook: z.string(),
});

export type Center = z.infer<typeof centerSchema>;
export type Testimonial = z.infer<typeof testimonialSchema>;
export type TeacherInfo = z.infer<typeof teacherInfoSchema>;
export type ContactInfo = z.infer<typeof contactInfoSchema>;

export type SiteData = {
  teacher: TeacherInfo;
  centers: Center[];
  testimonials: Testimonial[];
  contact: ContactInfo;
};
