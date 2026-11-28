---
name: insomnia-security
description: Run structured DevSecOps SAST/taint, live secret validation, SCA/SBOM, Web DAST, API/GraphQL, OSINT, 21,100+ 1-Day CVE verification, and network security audits via the Insomnia MCP Server (160 tools).
---

# Insomnia Security Audit Playbook

Use the Insomnia MCP Server (`insomnia_*` tools) to run accurate, low-noise security assessments while optimizing credit spend ($0.085/credit).

## 1. Confirm Authorization & Connectivity

1. Confirm the user owns or has explicit written authorization to test any live domain, IP, or cloud environment.
2. Call `insomnia_version` (0 credits) if verifying connectivity for the first time.

## 2. Recommended Tool Selection Workflows

### Code & Repository Security (DevSecOps / PR Review)
- `insomnia_sast` (2 cr): Multi-language SAST + source-to-sink taint analysis.
- `insomnia_secrets` (2 cr): Secret & API key scanning with live provider validation.
- `insomnia_deps` / `insomnia_sbom` (2 cr): Dependency CVE matching (SCA) and SBOM generation.
- `insomnia_iac` / `insomnia_docker` (2 cr): Terraform, Kubernetes, Dockerfile & CloudFormation security checks.

### External Attack Surface & Recon
- `insomnia_subdomain` + `insomnia_dns` (1 cr each): Subdomain discovery, CT logs, and full DNS posture (SPF/DMARC/DKIM/CAA).
- `insomnia_alive` + `insomnia_portscan` (1 cr each): Reachability probing and TCP/UDP port + banner discovery.
- `insomnia_enum` (1 cr): Web directory/vhost discovery and 29-protocol service enumeration.

### Web, API & Vulnerability Verification
- `insomnia_api` / `insomnia_graphql` (3 cr): REST and GraphQL security testing.
- `insomnia_sqli` / `insomnia_nosqli` / `insomnia_cve` (3 cr): Targeted injection and CVE verification.
- `insomnia_scan` (10 cr): Comprehensive OWASP Top 10 Web DAST audit.
- `insomnia_report` (1 cr): Consolidated executive & developer remediation report.

## 3. Output Standards

- Prioritize **validated** findings (live credentials, confirmed taint paths, verified CVEs) over informational noise.
- Include concrete remediation steps, affected file/URL, severity, and verification evidence for every finding.
