# 📖 Bangla Hadith API (Open Source)

![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Open Source](https://img.shields.io/badge/Open_Source-FREE-brightgreen?style=for-the-badge)

A professional, extremely fast, and completely free Open-Source REST API for fetching authentic Hadith collections in the Bengali language. 

Built natively on **Cloudflare Workers** (V8 Isolate Runtime), this API transforms legacy upstream POST/RPC endpoints into clean, predictable, and strictly typed RESTful `GET` requests served directly from the edge.

## ✨ Features

- **🚀 Edge-Optimized Performance:** Runs on Cloudflare's global edge network using the `workerd` runtime for near-zero latency.
- **🛡️ Strictly Typed:** 100% TypeScript with complete interface definitions eliminating ambiguity and providing excellent developer experience (DX).
- **RESTful Architecture:** Converts ambiguous upstream JSON payloads into predictable `GET` routes (`/books/:id/chapters/:id/hadiths`).
- **🌐 Cross-Origin Ready:** Native CORS headers integrated, making it instantly consumable from any frontend framework (React, Vue, Vite, etc.).
- **📦 Zero Dependencies:** No Node.js bloat. Pure ES Modules (ESM) leveraging native Web APIs (`fetch`, `Request`, `Response`).

## 📡 API Endpoints

The API is structured globally under `/api/v1/`. All endpoints return data in `application/json;charset=UTF-8` format.

### 1. Get All Hadith Books
Retrieves a paginated list of available Hadith collections (e.g., Sahih Bukhari, Sahih Muslim).

**Request:**
`GET /api/v1/books?page=1&limit=20`

### 2. Get Chapters by Book
Retrieves the chapters (Babs) belonging to a specific Hadith book.

**Request:**
`GET /api/v1/books/:bookId/chapters?page=1&limit=20`

*Example: `/api/v1/books/19/chapters` (Fetches chapters for Sahih Bukhari)*

### 3. Get Hadiths by Chapter
Retrieves the actual Hadith texts for a specific chapter within a book.

**Request:**
`GET /api/v1/books/:bookId/chapters/:chapterId/hadiths?page=1&limit=20`

*Example: `/api/v1/books/19/chapters/1/hadiths`*

## 💻 Response Schema

All successful responses follow this standardized structure:

```json
{
  "Success": true,
  "Message": "Success message...",
  "Pagination": {
    "TotalPage": 1,
    "TotalData": 7,
    "isNext": false,
    "isPrevious": false
  },
  "Data": [
    // Array of typed objects (HadithBook, HadithChapter, or Hadith)
  ]
}

```

## 🛠️ Tech Stack & Architecture

* **Runtime:** Cloudflare Workers (`workerd` V8-based application server)
* **Language:** TypeScript (Strict Mode)
* **Module System:** ES Modules (ESM)
* **Tooling:** Wrangler v3+

### Architectural Decisions

This project abstracts an upstream service (`services.deenislamic.com`). The upstream utilizes `POST` requests with JSON stringified bodies for data retrieval. This Worker acts as an intelligent proxy and router, converting these into standard `GET` requests, mapping the responses to strict TypeScript interfaces, and serving them via Cloudflare's edge caching infrastructure.

## 🚀 Getting Started

### Prerequisites

* [Node.js](https://nodejs.org/) (Only for package management and Wrangler CLI)
* A [Cloudflare](https://dash.cloudflare.com/) account.

### Local Development

1. **Clone the repository:**
```bash
git clone [https://github.com/visatk/Hadith-API-Bangla.git](https://github.com/visatk/Hadith-API-Bangla.git)
cd Hadith-API-Bangla

```


2. **Install dependencies:**
```bash
npm install

```


3. **Generate types and run the local development server:**
```bash
npm run dev

```


*The API will be available at `http://localhost:8787*`

### Deployment

Deploy directly to Cloudflare's global network using Wrangler:

```bash
npm run deploy

```

## 🤝 Contributing

Contributions are welcome! As this project targets the `workerd` runtime exclusively, please ensure any pull requests:

1. Avoid Node.js standard libraries (e.g., `fs`, `path`).
2. Utilize native Web APIs.
3. Maintain strict TypeScript typings.
4. Export valid ES Modules (`export default { fetch }`).

## 📄 License

This project is open-source and available under the [MIT License](https://www.google.com/search?q=LICENSE).
