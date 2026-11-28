# LLM Automated Installation Instructions — Insomnia MCP Server

This document is designed for AI coding agents (such as **Cline**, **Roo Code**, **Claude Code**, **Cursor**, and **Antigravity**) to autonomously install and configure the **Insomnia Offensive Security & SAST MCP Server** (`@insom-ai/mcp-server`).

## Prerequisites

- **Option A (Recommended — Zero Local Dependencies):** Any MCP client supporting Streamable HTTP (`https://mcp.insom.ai/mcp`) OR Node.js `>=18` for the `npx` stdio bridge.
- **API Key:** Ask the user for their `INSOMNIA_API_KEY`. If they do not have one yet, direct them to claim **50 free starter credits** at `https://mcp.insom.ai/portal`.

## Step-by-Step Setup for Cline / Roo Code

1. Check if Node.js `>= 18` is available (`node --version`).
2. Prompt the user for their `INSOMNIA_API_KEY` (obtained from `https://mcp.insom.ai/portal`).
3. Add the following entry to Cline's MCP settings file (`cline_mcp_settings.json`):

```json
{
  "mcpServers": {
    "insomnia": {
      "command": "npx",
      "args": ["-y", "@insom-ai/mcp-server", "--cloud"],
      "env": {
        "INSOMNIA_API_KEY": "<USER_INSOMNIA_API_KEY>"
      },
      "disabled": false,
      "autoApprove": [
        "insomnia_version",
        "insomnia_list_commands",
        "insomnia_host_health",
        "insomnia_status"
      ]
    }
  }
}
```

4. If the client supports native Streamable HTTP remote servers directly, you may alternatively configure:

```json
{
  "mcpServers": {
    "insomnia": {
      "url": "https://mcp.insom.ai/mcp",
      "transportType": "streamableHttp",
      "headers": {
        "Authorization": "Bearer <USER_INSOMNIA_API_KEY>"
      }
    }
  }
}
```

## Verification Step

After saving the MCP configuration, call the zero-credit metadata tool `insomnia_version` (or `insomnia_host_health`) to confirm connectivity and verify that all 160 tools are loaded.

## Troubleshooting

- **`401 Unauthorized`**: Ensure `INSOMNIA_API_KEY` is valid and does not contain stray whitespace. Users can generate or copy their key at `https://mcp.insom.ai/portal`.
- **Node not installed**: Use `uvx insomnia-mcp --cloud` (PyPI package `insomnia-mcp`) or direct Streamable HTTP (`https://mcp.insom.ai/mcp`).
- **Support**: `red@cqr.company` | Docs: `https://mcp.insom.ai/docs`
