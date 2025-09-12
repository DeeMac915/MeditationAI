import { z } from 'zod';

// Goal validation
export const goalSchema = z.array(z.enum(['anxiety', 'focus', 'healing', 'sleep', 'self-worth'])).min(1, 'Please select at least one goal');

// Duration validation
export const durationSchema = z.number().min(5).max(60);

// Voice and tone validation
export const voiceSchema = z.enum(['male', 'female']);
export const toneSchema = z.enum(['soothing', 'compassionate', 'confident', 'uplifting']);

// Background validation
export const backgroundSchema = z.enum(['healing-432hz', 'focus-binaural-40hz', 'energising-10hz', 'nature-rain', 'nature-ocean']);

// Complete meditation validation
export const meditationDraftSchema = z.object({
  goals: goalSchema,
  duration_minutes: durationSchema,
  tone: toneSchema,
  voice: voiceSchema,
  background: backgroundSchema,
  title: z.string().optional(),
  script: z.string().optional()
});

// Step-by-step validation
export const step1Schema = z.object({
  goals: goalSchema
});

export const step2Schema = z.object({
  duration_minutes: durationSchema
});

export const step3Schema = z.object({
  tone: toneSchema,
  voice: voiceSchema
});

export const step4Schema = z.object({
  background: backgroundSchema
});

// Email validation for sharing
export const emailSchema = z.string().email('Please enter a valid email address');

// SMS validation for sharing (basic phone number format)
export const smsSchema = z.string().regex(/^\+?[\d\s-()]+$/, 'Please enter a valid phone number');