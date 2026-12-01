<p align="center">
  <a href="https://mcp.insom.ai">
    <img src="./assets/icon-256.png" width="96" alt="Insomnia MCP Server">
  </a>
</p>
<h1 align="center">Insomnia Offensive Security, SAST &amp; Internal Network Tunnel MCP Server</h1>

<p align="center">
  <strong>159 enterprise cybersecurity, SAST/taint, live secret validation, Web DAST, OSINT, 21,100+ 1-Day CVE verification, 29-protocol enumeration, Active Directory, AI/LLM security, and Outbound Internal Network Tunnel tools for AI agents.</strong>
</p>

<p align="center">
  <a href="https://cursor.com/en/install-mcp?name=insomnia&config=eyJ1cmwiOiJodHRwczovL21jcC5pbnNvbS5haS9tY3AiLCJoZWFkZXJzIjp7IkF1dGhvcml6YXRpb24iOiJCZWFyZXIgWU9VUl9JTlNPTU5JQV9BUElfS0VZIn19">
    <img src="https://img.shields.io/badge/Cursor-Install_MCP-7c3aed?style=for-the-badge&logo=cursor&logoColor=white" alt="Add to Cursor">
  </a>
  <a href="https://vscode.dev/redirect/mcp/install?name=insomnia&config=%7B%22name%22%3A%22insomnia%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmcp.insom.ai%2Fmcp%22%2C%22headers%22%3A%7B%22Authorization%22%3A%22Bearer%20%24%7Binput%3Ainsomnia_api_key%7D%22%7D%7D">
    <img src="https://img.shields.io/badge/VS_Code-Install_MCP-0098FF?style=for-the-badge&logo=visualstudiocode&logoColor=white" alt="Install in VS Code">
  </a>
  <a href="https://insiders.vscode.dev/redirect/mcp/install?name=insomnia&config=%7B%22name%22%3A%22insomnia%22%2C%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmcp.insom.ai%2Fmcp%22%2C%22headers%22%3A%7B%22Authorization%22%3A%22Bearer%20%24%7Binput%3Ainsomnia_api_key%7D%22%7D%7D">
    <img src="https://img.shields.io/badge/VS_Code_Insiders-Install-24bfa5?style=for-the-badge&logo=visualstudiocode&logoColor=white" alt="Install in VS Code Insiders">
  </a>
  <a href="https://mcp.insom.ai/portal">
    <img src="https://img.shields.io/badge/Free_API_Key-50_Credits-16a34a?style=for-the-badge" alt="Claim 50 Free Credits">
  </a>
</p>

<p align="center">
  <a href="https://registry.modelcontextprotocol.io/"><img src="https://img.shields.io/badge/MCP-Official_Registry-7c3aed?style=flat-square" alt="Official MCP Registry"></a>
  <a href="https://glama.ai/mcp/servers/CQR-Cybersecurity-LLC/insomnia-mcp"><img src="https://glama.ai/mcp/servers/CQR-Cybersecurity-LLC/insomnia-mcp/badges/score.svg" alt="Glama MCP Score"></a>
  <a href="https://www.npmjs.com/package/@insom-ai/mcp-server"><img src="https://img.shields.io/npm/v/@insom-ai/mcp-server?style=flat-square&label=npm" alt="npm version"></a>
  <a href="https://pypi.org/project/insomnia-mcp/"><img src="https://img.shields.io/pypi/v/insomnia-mcp?style=flat-square&label=PyPI" alt="PyPI version"></a>
  <a href="https://mcp.insom.ai/tools"><img src="https://img.shields.io/badge/MCP_Tools-159-16a34a?style=flat-square" alt="159 Tools"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/Bridge_License-MIT-64748b?style=flat-square" alt="MIT License"></a>
</p>

---

## Why Insomnia MCP?

Most security MCP servers wrap a single linter or force you to maintain a fragile local Kali VM with 150 external CLI binaries. **Insomnia MCP (`v3.7.0`)** unifies **159 native security tools** across **10 specialized security engines** behind a single zero-install **Streamable HTTP Cloud MCP Cluster (`https://mcp.insom.ai/mcp`)** OR **local native CLI**, giving Claude, Cursor, VS Code, Windsurf, Cline, Roo Code, Antigravity, ChatGPT, JetBrains, and custom AI agents full AppSec + Offensive Security superpowers in 60 seconds.

### Core Platform Capabilities

- **Zero External Dependencies:** Connect in 60 seconds via Streamable HTTP (`https://mcp.insom.ai/mcp`), Legacy SSE (`https://mcp.insom.ai/sse`), `npx -y @insom-ai/mcp-server`, `uvx insomnia-mcp`, or Docker (`dominators/insomnia-mcp:3.7.0`).
- **Outbound Internal Network & Active Directory Pivot Tunnel (v4.0):** Securely scan private corporate subnets (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `*.corp`, `*.local`) and Active Directory forests from the cloud using a lightweight outbound-only HTTPS socket relay (`insomnia_pivot_download`, `insomnia_pivot_status`, `insomnia_pivot_scan`) — **zero inbound firewall ports**, **zero scanner code or exploit payloads on the internal host** (Windows `.exe`, Linux ELF, macOS).
- **True Parallel Multi-Tasking & Async Job Orchestration:** Backed by a **5-node isolated cloud cluster** (Gateway + SAST + DAST + Pentest + Sandbox Burst workers) supporting concurrent multi-target scans, real-time progress streaming, and full background job lifecycle control (`insomnia_jobs`, `insomnia_progress`, `insomnia_job_result`, `insomnia_job_pause`, `insomnia_job_resume`, `insomnia_job_cancel`, `insomnia_stop`).
- **10 Unified Security Engines:**
  1. **SAST, Taint & Supply Chain:** 16+ language static analysis + source-to-sink taint, live secret/API-key verification, SCA dependency CVEs, CycloneDX/SPDX SBOM, Terraform/K8s/Dockerfile IaC, Mobile (APK/IPA) & IoT Firmware.
  2. **Web DAST & API Security:** Full OWASP Top 10 scanner, SQLi, NoSQLi, MSSQL, SSRF, SSTI, XXE, REST/OpenAPI, GraphQL, CSRF, JWT/Token auditing, CMS fingerprinting, and OOB callbacks.
  3. **Recon, OSINT & 29-Protocol Enumeration:** Fast TCP/UDP port scanning, passive port discovery, subdomain/CT discovery, full DNS/SPF/DMARC/DKIM/CAA posture, SOCMINT/username enrichment, and deep enumeration across 29 network protocols (SMB, LDAP, Kerberos, RPC, NFS, WinRM, SSH, RDP, VNC, FTP, SMTP, MySQL, PostgreSQL, MSSQL, MongoDB, Redis, Elasticsearch, Docker, Kubernetes, SNMP, IPMI, DNS, etc.).
  4. **21,100+ 1-Day CVE Verification:** Automated CVE PoC validation & zero-false-positive verification sweeps.
  5. **Cloud, Kubernetes & Active Directory:** AWS/Azure/GCP/Cloudflare posture audits, Kubernetes RBAC/pod security, BloodHound analysis, AD attack paths, DCSync, NTLM recon/spray, and database privilege escalation.
  6. **AI / LLM & MCP Security Auditing:** OWASP LLM01–LLM10 prompt-injection/jailbreak testing, remote MCP server security audits, AI Agent `SKILL.md` scanning, and MITRE ATLAS + CVSS 3.1 risk scoring.
  7. **Forensics, Crypto & Post-Quantum (PQC):** PCAP/EVTX/log analysis, DFIR, cryptographic auditing, and Post-Quantum TLS/SSH readiness scanning.
  8. **Built-In Scope Firewall & Multi-Tenant Isolation:** Automatic SSRF/loopback/cloud-metadata (`169.254.169.254`) blocking, atomic credit metering, per-tenant job/report isolation, and OAuth 2.1 (RFC 9728).
  9. **Real-Risk Scoring & Executive Reporting:** EPSS/KEV risk prioritization (`1–1000`), SLA remediation tracking, and HTML/JSON/SARIF 2.1.0 report export.
  10. **Full MCP Spec Compliance:** `ToolAnnotations` (`title`, `readOnlyHint`, `destructiveHint`, `idempotentHint`, `openWorldHint`) on all 159 tools, `/.well-known/mcp.json`, `/.well-known/mcp/server-card.json` (SEP-1649/2127), `/.well-known/ai-catalog.json`, `/.well-known/agent.json` (A2A), and `/llms.txt`.

---

## Outbound Internal Network & Active Directory Tunnel (v4.0)

Need Claude or Cursor to audit an **internal private network (`10.x.x.x`, `172.16.x.x`, `192.168.x.x`)** or **Active Directory domain** without opening inbound firewall ports or deploying heavy scanners inside the LAN?

```text
[AI Agent: Claude / Cursor / VS Code]
        │  Streamable HTTP (TLS 1.3 + Bearer / OAuth 2.1)
        ▼
[Insomnia MCP Cloud Cluster — https://mcp.insom.ai/mcp]
   All protocol crafting (SMB2, NTLMSSP, LDAPv3 ASN.1, HTTP, Web DAST, CVE checks)
   runs 100% server-side inside isolated workers
        ▲  Outbound-only HTTPS Encrypted Socket Tunnel (zero inbound ports!)
        │
[Lightweight Tunnel Agent on Internal Host — Windows / Linux / macOS]
   Pure TCP/UDP/HTTP/DNS socket forwarder · Zero scanner binaries · Zero exploit payloads
        │
        ▼
[Authorized Internal Targets: 10.0.0.0/8 · 192.168.0.0/16 · AD Domain Controllers]
```

**3-Step Tunnel Workflow Inside Your AI IDE:**
1. Call `insomnia_pivot_download` to get your tenant-scoped outbound Tunnel Agent (zero scanner payloads).
2. Run the agent on an authorized jump host — verify online status with `insomnia_pivot_status`.
3. Run internal port scans, SMB/LDAP/AD audits, Web DAST, SQLi, or CVE verification across private targets via `insomnia_pivot_scan` (supports up to 10 concurrent relays per tenant).

---

## Step 1: Claim Your Free 50-Credit API Key

Visit **[https://mcp.insom.ai/portal](https://mcp.insom.ai/portal)** to claim an instant API key with **50 free credits** (no credit card required).
- **Pay-As-You-Go:** **$85 USD for 1,000 credits ($0.085 / credit)** — credits never expire.
- **Interactive Cost Calculator:** [https://mcp.insom.ai/calculator](https://mcp.insom.ai/calculator)

---

## Step 2: Connect Any AI Client (12+ Platforms)

### 1. Remote Streamable HTTP (Claude.ai, Claude Desktop Connectors, Cursor, VS Code, Antigravity, ChatGPT)

- **Endpoint URL:** `https://mcp.insom.ai/mcp`
- **Legacy SSE URL:** `https://mcp.insom.ai/sse`
- **Authorization Header:** `Bearer YOUR_INSOMNIA_API_KEY`

```json
{
  "mcpServers": {
    "insomnia": {
      "type": "http",
      "url": "https://mcp.insom.ai/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_INSOMNIA_API_KEY"
      }
    }
  }
}
```

### 2. Claude Code (CLI & Plugin Marketplace)

```bash
# Direct remote Streamable HTTP registration:
claude mcp add --transport http insomnia https://mcp.insom.ai/mcp \
  --header "Authorization: Bearer YOUR_INSOMNIA_API_KEY"

# Or install as a Claude Code Plugin (MCP Server + Security Agent Skill):
/plugin marketplace add CQR-Cybersecurity-LLC/insomnia-mcp
/plugin install insomnia-security@insomnia-mcp
```

### 3. Claude Desktop, Cline & Roo Code (`npx` Parallel Stdio Bridge)

```json
{
  "mcpServers": {
    "insomnia": {
      "command": "npx",
      "args": ["-y", "@insom-ai/mcp-server"],
      "env": {
        "INSOMNIA_API_KEY": "YOUR_INSOMNIA_API_KEY"
      }
    }
  }
}
```

### 4. Cursor (`~/.cursor/mcp.json`)

Click the **[Install in Cursor](https://cursor.com/en/install-mcp?name=insomnia&config=eyJ1cmwiOiJodHRwczovL21jcC5pbnNvbS5haS9tY3AiLCJoZWFkZXJzIjp7IkF1dGhvcml6YXRpb24iOiJCZWFyZXIgWU9VUl9JTlNPTU5JQV9BUElfS0VZIn19)** badge above or add:

```json
{
  "mcpServers": {
    "insomnia": {
      "url": "https://mcp.insom.ai/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_INSOMNIA_API_KEY"
      }
    }
  }
}
```

### 5. VS Code / GitHub Copilot (`.vscode/mcp.json`)

```json
{
  "inputs": [
    {
      "type": "promptString",
      "id": "insomnia_api_key",
      "description": "Insomnia API Key (50 free credits at https://mcp.insom.ai/portal)",
      "password": true
    }
  ],
  "servers": {
    "insomnia": {
      "type": "http",
      "url": "https://mcp.insom.ai/mcp",
      "headers": {
        "Authorization": "Bearer ${input:insomnia_api_key}"
      }
    }
  }
}
```

### 6. Windsurf, `uvx`, Docker, JetBrains, Zed & n8n

- **Windsurf (`~/.codeium/windsurf/mcp_config.json`):** `serverUrl: "https://mcp.insom.ai/mcp"` with `Authorization: Bearer YOUR_INSOMNIA_API_KEY`.
- **uvx / Python Parallel Bridge:** `command: "uvx"`, `args: ["insomnia-mcp"]`, `env: { "INSOMNIA_API_KEY": "..." }`.
- **Docker Container:** `docker run -i --rm -e INSOMNIA_API_KEY dominators/insomnia-mcp:3.7.0` (or `ghcr.io/cqr-cybersecurity-llc/insomnia-mcp:3.7.0`).
- **JetBrains / Zed / n8n:** Configure `https://mcp.insom.ai/mcp` (Streamable HTTP) or `npx -y @insom-ai/mcp-server` (stdio).

---

## Complete Command Reference (All 159 MCP Tools Across 10 Engines)

Browse live schemas & natural-language prompts at **[https://mcp.insom.ai/tools](https://mcp.insom.ai/tools)**.

| Engine | Typical Credits | MCP Commands |
|---|---:|---|
| **1. Web DAST, API & Injection (19)** | 3–10 cr | `insomnia_scan`, `insomnia_sqli`, `insomnia_nosqli`, `insomnia_mssql`, `insomnia_webexploit`, `insomnia_audit`, `insomnia_graphql`, `insomnia_api`, `insomnia_apikey`, `insomnia_csrf`, `insomnia_jwt`, `insomnia_token`, `insomnia_cms`, `insomnia_hosting`, `insomnia_oob`, `insomnia_http`, `insomnia_get`, `insomnia_post`, `insomnia_request` |
| **2. Recon, OSINT & 29-Protocol Enum (18)** | 1 cr | `insomnia_portscan`, `insomnia_alive`, `insomnia_enum`, `insomnia_subdomain`, `insomnia_dns`, `insomnia_osint`, `insomnia_passive`, `insomnia_surface`, `insomnia_username`, `insomnia_enrich`, `insomnia_socmint`, `insomnia_network`, `insomnia_connect`, `insomnia_multiclient`, `insomnia_segmentation`, `insomnia_monitor`, `insomnia_privacy`, `insomnia_news` |
| **3. SAST, Secrets, Supply Chain & Cloud (17)** | 2–5 cr | `insomnia_sast`, `insomnia_iac`, `insomnia_secrets`, `insomnia_deps`, `insomnia_sbom`, `insomnia_docker`, `insomnia_image`, `insomnia_cloud`, `insomnia_cloud_providers`, `insomnia_cloud_audit`, `insomnia_cloud_assets`, `insomnia_k8s`, `insomnia_kube`, `insomnia_kubernetes`, `insomnia_mobile`, `insomnia_extension`, `insomnia_firmware` |
| **4. 1-Day CVEs & Exploitation (12)** | 3–15 cr | `insomnia_cve`, `insomnia_oneday`, `insomnia_oneday_audit`, `insomnia_exploit`, `insomnia_feeds`, `insomnia_overflow`, `insomnia_msf`, `insomnia_chains`, `insomnia_payload`, `insomnia_listen`, `insomnia_c2`, `insomnia_sessions` |
| **5. Active Directory, Creds & Pivot Tunnel (19)** | 0–5 cr | `insomnia_pivot_status`, `insomnia_pivot_download`, `insomnia_pivot_scan`, `insomnia_ad`, `insomnia_ad_autopwn`, `insomnia_smb`, `insomnia_bloodhound`, `insomnia_dcsync`, `insomnia_dc_exploit`, `insomnia_ntlm_recon`, `insomnia_ntlm_spray`, `insomnia_ntlm_capture`, `insomnia_spray`, `insomnia_brute`, `insomnia_crack`, `insomnia_recover`, `insomnia_privesc`, `insomnia_db_privesc`, `insomnia_browser_creds` |
| **6. AI, LLM & MCP Security Auditing (9)** | 2–10 cr | `insomnia_ai`, `insomnia_ai_scan`, `insomnia_ai_engagement`, `insomnia_agent_scan`, `insomnia_agent_skill_scan`, `insomnia_agent_skill_discover`, `insomnia_mcp_audit`, `insomnia_mcp_jailbreak`, `insomnia_mcp_risk` |
| **7. Forensics, Crypto & PQC (12)** | 1–2 cr | `insomnia_pcap`, `insomnia_logs`, `insomnia_forensics`, `insomnia_vmextract`, `insomnia_wallet`, `insomnia_encode`, `insomnia_decode`, `insomnia_hash`, `insomnia_entropy`, `insomnia_crypto`, `insomnia_pqc`, `insomnia_stress` |
| **8. Local Red Team, Wireless & Proxy (14)** | Local | `insomnia_proxy`, `insomnia_intercept_suite`, `insomnia_packet_forge`, `insomnia_serve`, `insomnia_rogue`, `insomnia_update_hijack`, `insomnia_faker_wizard`, `insomnia_phish`, `insomnia_se_campaign`, `insomnia_wifi`, `insomnia_portal`, `insomnia_ir`, `insomnia_physical`, `insomnia_applocker` |
| **9. Reporting, Risk, Billing & Search (14)** | 0–1 cr | `insomnia_report`, `insomnia_findings_summary`, `insomnia_my_projects`, `insomnia_project`, `insomnia_risk`, `insomnia_remediation`, `insomnia_criticality`, `insomnia_exceptions`, `insomnia_history`, `insomnia_billing`, `insomnia_keys`, `insomnia_schedule`, `search`, `fetch` |
| **10. Parallel Jobs, Health & Admin (25)** | 0 cr | `insomnia_status`, `insomnia_progress`, `insomnia_jobs`, `insomnia_job_result`, `insomnia_job_pause`, `insomnia_job_resume`, `insomnia_job_cancel`, `insomnia_stop`, `insomnia_version`, `insomnia_help`, `insomnia_list_commands`, `insomnia_modules`, `insomnia_plugins`, `insomnia_wizard`, `insomnia_defaults`, `insomnia_tool`, `insomnia_mcp`, `insomnia_server_stats`, `insomnia_host_health`, `insomnia_firewall_status`, `insomnia_firewall_toggle`, `insomnia_raw`, `insomnia_install`, `insomnia_update`, `insomnia_uninstall` |

---

## Machine-Readable Discovery Endpoints

| Standard | Live URL |
|---|---|
| Official MCP Registry Manifest (`2025-12-11`) | `https://mcp.insom.ai/.well-known/mcp.json` |
| OAuth 2.1 Protected Resource Metadata (RFC 9728) | `https://mcp.insom.ai/.well-known/oauth-protected-resource` |
| MCP Server Card (SEP-1649 / SEP-2127) | `https://mcp.insom.ai/.well-known/mcp/server-card.json` |
| Domain AI Catalog (SEP-2127) | `https://mcp.insom.ai/.well-known/ai-catalog.json` |
| Google A2A Agent Card | `https://mcp.insom.ai/.well-known/agent.json` |
| LLM Agent Handbook | `https://mcp.insom.ai/llms.txt` |
| Live Pricing & Credit Matrix | `https://mcp.insom.ai/pricing` |
| Health Probe | `https://mcp.insom.ai/healthz` |

---

## Responsible Use & Support

Insomnia MCP is built for authorized security assessments, DevSecOps pipelines, bug bounty programs, and defensive auditing. Only test targets you own or have explicit written authorization to assess.

- **Portal & Free 50-Credit Key:** [https://mcp.insom.ai/portal](https://mcp.insom.ai/portal)
- **All 159 Tools Reference:** [https://mcp.insom.ai/tools](https://mcp.insom.ai/tools)
- **Empirical Benchmarks:** [https://mcp.insom.ai/benchmark](https://mcp.insom.ai/benchmark)
- **Interactive Cost Calculator:** [https://mcp.insom.ai/calculator](https://mcp.insom.ai/calculator)
- **Security & Support:** `red@cqr.company` · [Terms](https://insom.ai/terms) · [Privacy](https://insom.ai/privacy) · [CQR Cybersecurity LLC](https://insom.ai)



[![AllMCPs Verified](https://allmcps.com/api/badge/insomnia-mcp)](https://allmcps.com/mcp/insomnia-mcp?verify=aab8aa79-24df-4111-8054-784f3c3ff47f)
