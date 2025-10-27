import { readFileSync, writeFileSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Author, CreateAuthor } from '../schemas/authorsSchema.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const AUTHORS_FILE = path.join(__dirname, '../data/authors.json');

function loadAuthors(): Author[] {
  try {
    const data = readFileSync(AUTHORS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

function saveAuthors(authors: Author[]): void {
  writeFileSync(AUTHORS_FILE, JSON.stringify(authors, null, 2));
}

export function getAllAuthors(): Author[] {
  return loadAuthors();
}

export function getAuthorById(id: number): Author | undefined {
  const authors = loadAuthors();
  return authors.find((author) => author.id === id);
}

export function createAuthor(authorData: CreateAuthor): Author {
  const authors = loadAuthors();
  
  const newId = authors.length > 0 
    ? Math.max(...authors.map((a) => a.id)) + 1 
    : 1;
  
  const newAuthor: Author = {
    ...authorData,
    id: newId,
  };
  
  authors.push(newAuthor);
  saveAuthors(authors);
  
  return newAuthor;
}

export function deleteAuthor(id: number): boolean {
  const authors = loadAuthors();
  const initialLength = authors.length;
  
  const filteredAuthors = authors.filter((author) => author.id !== id);
  
  if (filteredAuthors.length === initialLength) {
    return false;
  }
  
  saveAuthors(filteredAuthors);
  return true;
}