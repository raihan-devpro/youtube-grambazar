import z from "zod";

export const LoginFormSchema = z.object({
  phone: z.string().regex(/^01[3-9]\d{8}$/, {
    message: 'Invalid phone number',
  }),
  password: z.string().min(1, 'Password is required'),
})