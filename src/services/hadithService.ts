import { ApiResponse, HadithBook, HadithChapter, Hadith } from '../types';

const UPSTREAM_BASE_URL = "https://services.deenislamic.com/api/Hadith";

const DEFAULT_HEADERS = {
  "accept": "application/json",
  "client": "3",
  "content-type": "application/json",
  "Referer": "https://deenislamic.com/",
};

/**
 * Fetches the list of all available Hadith books.
 * Maps to upstream: /AllHadithBook [cite: 4]
 */
export async function fetchAllBooks(page: number = 1, limit: number = 20): Promise<Response> {
  const payload = JSON.stringify({ language: "bn", page, content: limit });
  
  return fetch(`${UPSTREAM_BASE_URL}/AllHadithBook`, {
    method: "POST",
    headers: DEFAULT_HEADERS,
    body: payload
  });
}

/**
 * Fetches chapters for a specific book ID.
 * Maps to upstream: /HadithChapterByBookId [cite: 6]
 */
export async function fetchChaptersByBook(bookId: string, page: number = 1, limit: number = 20): Promise<Response> {
  const payload = JSON.stringify({ bookId, language: "bn", page, content: limit });
  
  return fetch(`${UPSTREAM_BASE_URL}/HadithChapterByBookId`, {
    method: "POST",
    headers: DEFAULT_HEADERS,
    body: payload
  });
}

/**
 * Fetches Hadiths for a specific chapter within a book.
 * Maps to upstream: /HadithByChapterFromBook [cite: 8]
 */
export async function fetchHadithsByChapter(bookId: string, chapterId: string, page: number = 1, limit: number = 20): Promise<Response> {
  const payload = JSON.stringify({ bookId, chapterId, language: "bn", page, content: limit });
  
  return fetch(`${UPSTREAM_BASE_URL}/HadithByChapterFromBook`, {
    method: "POST",
    headers: DEFAULT_HEADERS,
    body: payload
  });
}
