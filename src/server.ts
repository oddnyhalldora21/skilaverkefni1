import express from 'express';
import authorsRouter from './routes/authors.ts';
import articlesRouter from './routes/articles.ts';
import { errorHandler } from './middleware/errorHandler.ts';

const app = express();
const port = 3000;

app.use(express.json());

app.use((request, response, next) => {
  const timestamp = new Date().toISOString();
  console.log(`${timestamp} ${request.method} ${request.originalUrl}`);
  if (request.method === 'POST' || request.method === 'PATCH') {
    console.log(request.body);
  }
  next();
});

app.use('/api/authors', authorsRouter);
app.use('/api/articles', articlesRouter);

app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});