# Smart Resume Parser Node: Resume Text Prompt Sketch, Honest Limits

An Express sketch toward a resume parser for recruiters. The plan is PDF upload, server text extraction, and a strict candidate JSON schema. The committed code is one route that accepts resume text and asks a model for name, email, and skills. A usable PDF resume parser is not yet built.

Write-up with honest limits: https://muhammadrauf.com/smart-resume-parser-node-resume-parser-api/

## Honest scope first

This is an educational sketch. Read this before connecting it to any hiring system.

- No upload route, file picker, paste box, or PDF extraction exists. The upload and PDF libraries named in the plan are not in the dependencies. The static page says Day 119 and its script only logs a line.
- The prompt asks name, email, and skills only. Phone and years of experience, promised in the plan, are never requested. No work history, education, location, or links.
- The model reply is returned as one raw string, never parsed or schema validated. No confidence, evidence, missing field warning, or human review state.
- Resume text is unfenced in the prompt, so a candidate document can steer the parser. Whole resume text goes to a third party model with no consent, redaction, or retention note.
- The route is unauthenticated with no rate limit, timeout, or cost cap. Empty text still bills a call. Generic error, no logging. Older hardcoded model.
- Skills are unnormalised, duplicates and synonyms unchecked. Test asserts true and checks nothing else.

## Installation

```bash
git clone https://github.com/muhammadrauf786/Smart-Resume-Parser-Node.git
cd Smart-Resume-Parser-Node
npm install
# Create a .env file with your OPENAI_API_KEY, then:
npm start
```

## Usage

Start the server and send resume text as JSON to the parse route on port 3000. Check every returned field by eye. Only process resumes you have permission to process, and do not expose the route publicly without authentication and limits.

## Testing

Syntax checks were run on both JavaScript files on 27 December 2026 and passed. The existing test was run and passed, but it only asserts true. No server, browser, PDF, resume, or model was run. This README is based on a static trace of the committed source.

## Build order

1. Upload and paste interface with clear states.
2. PDF extraction plus OCR for scanned resumes, with type, size, and page limits.
3. Full candidate schema including phone and years of experience.
4. Fence resume text as data, parse and validate every reply.
5. Normalise skills, keep evidence and confidence per field, human review.
6. Authentication, rate limit, timeout, cost cap, privacy and retention rules.
7. Tests with layout fixtures: columns, scans, tables, employment gaps.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Every extraction claim needs a resume fixture.

## License

MIT, see [LICENSE](LICENSE).
