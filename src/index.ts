import { fetchAllBooks, fetchChaptersByBook, fetchHadithsByChapter } from './services/hadithService';

export interface Env {
  // Bindings like D1, KV, or R2 would go here if we cache the data later.
}

// CORS Headers to ensure the API is fully accessible as an Open Source public API
const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type": "application/json;charset=UTF-8"
};

function jsonResponse(data: any, status: number = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: CORS_HEADERS
  });
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method;

    // Handle CORS Preflight
    if (method === "OPTIONS") {
      return new Response(null, { headers: CORS_HEADERS });
    }

    // Ensure we only accept GET requests for our public Open API
    if (method !== "GET") {
      return jsonResponse({ success: false, message: "Method Not Allowed" }, 405);
    }

    try {
      // Route: GET /api/v1/books
      if (path === "/api/v1/books") {
        const page = parseInt(url.searchParams.get("page") || "1");
        const limit = parseInt(url.searchParams.get("limit") || "20");
        
        const upstreamResponse = await fetchAllBooks(page, limit);
        const data = await upstreamResponse.json();
        return jsonResponse(data);
      }

      // Route: GET /api/v1/books/:bookId/chapters
      const chapterMatch = path.match(/^\/api\/v1\/books\/(\d+)\/chapters$/);
      if (chapterMatch) {
        const bookId = chapterMatch[1];
        const page = parseInt(url.searchParams.get("page") || "1");
        const limit = parseInt(url.searchParams.get("limit") || "20");

        const upstreamResponse = await fetchChaptersByBook(bookId, page, limit);
        const data = await upstreamResponse.json();
        return jsonResponse(data);
      }

      // Route: GET /api/v1/books/:bookId/chapters/:chapterId/hadiths
      const hadithMatch = path.match(/^\/api\/v1\/books\/(\d+)\/chapters\/(\d+)\/hadiths$/);
      if (hadithMatch) {
        const bookId = hadithMatch[1];
        const chapterId = hadithMatch[2];
        const page = parseInt(url.searchParams.get("page") || "1");
        const limit = parseInt(url.searchParams.get("limit") || "20");

        const upstreamResponse = await fetchHadithsByChapter(bookId, chapterId, page, limit);
        const data = await upstreamResponse.json();
        return jsonResponse(data);
      }

      // Fallback Route
      return jsonResponse({ success: false, message: "Endpoint not found." }, 404);

    } catch (error) {
      console.error("API Error:", error);
      return jsonResponse({ success: false, message: "Internal Server Error" }, 500);
    }
  },
};
