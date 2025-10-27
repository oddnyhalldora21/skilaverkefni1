import { z } from 'zod';


export const createAuthorSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  bio: z.string().optional()
});


export const authorSchema = createAuthorSchema.extend({
  id: z.number()
});


export type CreateAuthor = z.infer<typeof createAuthorSchema>;
export type Author = z.infer<typeof authorSchema>;