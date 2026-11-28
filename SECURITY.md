# Security Policy

## Reporting a Vulnerability

CQR Cybersecurity LLC takes the security of the Insomnia MCP Bridge and the Insomnia Cloud MCP platform (`https://mcp.insom.ai`) seriously.

If you discover a security vulnerability, please report it responsibly to:

- **Email:** `red@cqr.company`
- **Subject:** `[SECURITY] Insomnia MCP Vulnerability Report`
- **Response SLA:** Acknowledgment within 24 hours; triage and remediation plan within 72 hours.

Please do **not** open public GitHub issues for undisclosed vulnerabilities.

## Scope & Guardrails

- This open-source repository contains the lightweight MIT-licensed MCP stdio-to-Streamable-HTTP bridge, manifests, and client plugins.
- All cloud tool executions on `https://mcp.insom.ai/mcp` enforce:
  - Per-tenant job, report, and workspace isolation
  - Scope Firewall blocking loopback, link-local, metadata (`169.254.169.254`), and unauthorized RFC 1918 targets
  - Rate limiting and credit metering
  - Strict TLS 1.3 + HSTS + Bearer/OAuth 2.1 authentication
- Users must only test targets they own or have explicit written authorization to assess.
