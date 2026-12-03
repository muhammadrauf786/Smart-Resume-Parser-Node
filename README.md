# Smart Resume Parser (Node)

Upload a resume PDF and get a structured candidate profile as JSON.

## What it does

- Accepts a PDF upload (or pasted text) through a simple Vanilla JS frontend
- The Node.js backend extracts the raw text with `pdf-parse` — files are not saved to disk permanently
- An LLM maps the unstructured text into a strict JSON schema: **Name, Email, Phone, Skills (array), and Years of Experience**

## Features

- **File upload:** Frontend uploads PDFs via `FormData`
- **PDF extraction:** `multer` accepts the file and `pdf-parse` extracts the text
- **JSON schema extraction:** LLM output is a standard candidate JSON profile

## Tech Stack

- HTML, CSS, Vanilla JS (frontend) + Node.js (backend)
- `express`, `openai`, `multer`, `pdf-parse`

## Usage

1. Install dependencies: `npm install`
2. Add your OpenAI API key to a `.env` file
3. Start the server, upload a resume PDF in the browser, and receive the parsed candidate JSON

## License

MIT — see the LICENSE file.
