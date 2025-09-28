import { z } from 'zod';

export const userSchema = z.object({
  firstName: z.string().min(1, 'FirstName is required'),
  lastName: z.string().min(1, 'LastName is required'),
  email: z.email(),
  phone: z.string().min(1, 'Phone is required'),
});

export type CreateUserSchema = z.infer<typeof userSchema>;
