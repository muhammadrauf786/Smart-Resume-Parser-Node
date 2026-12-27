# Security Policy

Supported version: v0.1.0, the initial public release.

Known limits: no PDF upload or extraction, phone and years of experience never requested, raw model string returned without parsing or schema validation, resume text unfenced so candidate documents can steer output, whole resume sent to a third party model with no consent or retention note, unauthenticated route with no rate limit timeout or cost cap, empty text still bills, generic error with no logging, older hardcoded model, test asserts true only. Do not connect it to an ATS or expose it publicly.

Report vulnerabilities through the repository issue tracker without sensitive details or real candidate data, or contact the maintainer through his public profile.
