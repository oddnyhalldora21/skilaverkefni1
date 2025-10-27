import { z } from 'zod';


export const createArticleSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  content: z.string().min(1, 'Content is required'),
  authorId: z.number().positive('Author ID must be a positive number')
});


export const articleSchema = createArticleSchema.extend({
  id: z.number()
});


export type CreateArticle = z.infer<typeof createArticleSchema>;
export type Article = z.infer<typeof articleSchema>;