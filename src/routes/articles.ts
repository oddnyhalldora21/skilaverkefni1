import express from 'express';
import { validate } from '../middleware/validate.ts';
import { createArticleSchema } from '../schemas/articlesSchema.ts';
import {
  getAllArticles,
  getArticleById,
  createArticle,
  deleteArticle,
} from '../service/articlesService.ts';

const router = express.Router();

router.get('/', (request, response) => {
  const articles = getAllArticles();
  response.status(200).json(articles);
});

router.get('/:id', (request, response) => {
  const id = Number(request.params.id);
  const article = getArticleById(id);

  if (!article) {
    response.status(404).json({ error: 'Article not found' });
    return;
  }

  response.status(200).json(article);
});

router.post('/', validate(createArticleSchema), (request, response) => {
  const { title, content, authorId } = request.body;
  const newArticle = createArticle({ title, content, authorId });
  response.status(201).json(newArticle);
});

router.delete('/:id', (request, response) => {
  const id = Number(request.params.id);
  const deleted = deleteArticle(id);

  if (!deleted) {
    response.status(404).json({ error: 'Article not found' });
    return;
  }

  response.status(204).send('');
});

export default router;