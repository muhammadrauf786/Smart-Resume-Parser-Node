# Product Requirements Document (PRD)

**Project Title:** Smart Resume Parser (Node)
**Category:** Vanilla JS & Node.js - AI Frontend/Backend Utilities
**Target Audience:** HR Tech, Recruiters.

## 1. Executive Summary & Objective
Parsing resumes is notoriously hard because every PDF is formatted differently. The "Smart Resume Parser" allows a user to upload a PDF or paste text. The Node backend uses `pdf-parse` to extract the raw text, and then uses an LLM to extract the data into a strict JSON schema: Name, Email, Phone, Skills (Array), and Years of Experience.

## 2. Core Features & Capabilities
- **File Upload:** Frontend UI uses Vanilla JS to upload a PDF file via `FormData`.
- **PDF Extraction:** Backend uses `multer` to accept the file and `pdf-parse` to extract the text without saving the file to disk permanently.
- **JSON Schema Extraction:** The LLM maps the unstructured text into a standard Candidate JSON profile.

## 3. Technical Specifications & Architecture
- **Language:** HTML, CSS, Vanilla JS, Node.js.
- **Paradigm:** File Upload & Data Extraction.
- **Dependencies (Backend):** `express`, `openai`, `multer`, `pdf-parse`.

### 3.1 Required Directory Structure
```text
Smart_Resume_Parser_Node/
├── Smart_Resume_Parser_Node_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── src/
│   ├── index.js
│   ├── public/
│   │   ├── index.html
│   │   ├── style.css
│   │   └── app.js
└── tests/
    └── test_parser.js
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "HR Tech Boilerplate" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Start Resume Parser API`.
  - **Commit 2:** Message: `Add multer and pdf-parse for handling uploads`.
  - **Commit 3:** Message: `Add LLM JSON extraction and frontend upload UI`.

## 5. Security & Edge Cases
- **Malicious Uploads:** The endpoint must strictly validate that the `mimetype` is exactly `application/pdf` and the file size is under 2MB to prevent ZIP bombs or malware uploads to the server.
