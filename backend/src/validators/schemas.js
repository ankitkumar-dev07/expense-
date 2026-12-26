import { z } from 'zod';
export const registerSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().email(),
  password: z.string().min(8).max(128),
});
export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});
export const transactionSchema = z.object({
  type: z.enum(['income', 'expense']),
  amount: z.coerce.number().positive().finite(),
  category: z.string().trim().min(1).max(60),
  description: z.string().max(240).optional(),
  date: z.coerce.date().optional(),
  notes: z.string().max(1000).optional(),
  tags: z.array(z.string().max(30)).max(10).optional(),
});
export const validate = (schema, data) => schema.safeParse(data);
