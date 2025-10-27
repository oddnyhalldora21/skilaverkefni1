import { readFileSync, writeFileSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Article, CreateArticle } from '../schemas/arcticlesSchema.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ARTICLES_FILE = path.join(__dirname, '../data/articles.json');

function loadArticles(): Article[] {
  try {
    const data = readFileSync(ARTICLES_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

function saveArticles(articles: Article[]): void {
  writeFileSync(ARTICLES_FILE, JSON.stringify(articles, null, 2));
}

export function getAllArticles(): Article[] {
  return loadArticles();
}

export function getArticleById(id: number): Article | undefined {
  const articles = loadArticles();
  return articles.find((article) => article.id === id);
}

export function getArticlesByAuthorId(authorId: number): Article[] {
  const articles = loadArticles();
  return articles.filter((article) => article.authorId === authorId);
}

export function createArticle(articleData: CreateArticle): Article {
  const articles = loadArticles();
  
  const newId = articles.length > 0 
    ? Math.max(...articles.map((a) => a.id)) + 1 
    : 1;
  
  const newArticle: Article = {
    ...articleData,
    id: newId,
  };
  
  articles.push(newArticle);
  saveArticles(articles);
  
  return newArticle;
}

export function deleteArticle(id: number): boolean {
  const articles = loadArticles();
  const initialLength = articles.length;
  
  const filteredArticles = articles.filter((article) => article.id !== id);
  
  if (filteredArticles.length === initialLength) {
    return false;
  }
  
  saveArticles(filteredArticles);
  return true;
}