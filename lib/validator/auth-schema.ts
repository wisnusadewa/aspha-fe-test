import z from 'zod';

export const registerUserSchema = z
  .object({
    email: z.email(),
    password: z.string().min(6, 'password is required'),
    cPassword: z.string().min(1, 'confirm password is required '),
  })
  .refine((data) => data.password === data.cPassword, {
    path: ['cPassword'],
    message: 'confirm password must be same with password!',
  });

export const loginUserSchema = z.object({
  email: z.email(),
  password: z.string().min(6, 'password is required'),
});

export type LoginUserSchemaType = z.infer<typeof loginUserSchema>;
export type RegisterUserSchemaType = z.infer<typeof registerUserSchema>;
