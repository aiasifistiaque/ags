import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  subject: z.string().min(3, 'Please select a subject'),
  message: z.string().min(20, 'Message must be at least 20 characters'),
});

export type ContactFormData = z.infer<typeof contactSchema>;

export const applySchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  countryOfInterest: z.string().min(1, 'Please select a destination country'),
  universityOfInterest: z.string().optional(),
  studyLevel: z.enum(['Bachelor', 'Master', 'PhD', 'Foundation', 'Diploma']),
  preferredIntake: z.string().min(1, 'Please select an intake'),
  currentQualification: z.string().min(2, 'Please describe your current qualification'),
  ieltsScore: z.string().optional(),
  message: z.string().optional(),
});

export type ApplyFormData = z.infer<typeof applySchema>;
