import express from 'express';
import { validate } from '../middleware/validate.ts';
import { createAuthorSchema } from '../schemas/authorSchema.ts';
import {
  getAllAuthors,
  getAuthorById,
  createAuthor,
  deleteAuthor,
} from '../service/authorsService.ts';
import { getArticlesByAuthorId } from '../service/articlesService.ts';

const router = express.Router();

router.get('/', (request, response) => {
  const authors = getAllAuthors();
  response.status(200).json(authors);
});

router.get('/:id', (request, response) => {
  const id = Number(request.params.id);
  const author = getAuthorById(id);

  if (!author) {
    response.status(404).json({ error: 'Author not found' });
    return;
  }

  response.status(200).json(author);
});

router.get('/:id/articles', (request, response) => {
  const id = Number(request.params.id);
  const author = getAuthorById(id);

  if (!author) {
    response.status(404).json({ error: 'Author not found' });
    return;
  }

  const articles = getArticlesByAuthorId(id);
  response.status(200).json(articles);
});

router.post('/', validate(createAuthorSchema), (request, response) => {
  const { name, email, bio } = request.body;
  const newAuthor = createAuthor({ name, email, bio });
  response.status(201).json(newAuthor);
});

router.delete('/:id', (request, response) => {
  const id = Number(request.params.id);
  const deleted = deleteAuthor(id);

  if (!deleted) {
    response.status(404).json({ error: 'Author not found' });
    return;
  }

  response.status(204).send('');
});

export default router;