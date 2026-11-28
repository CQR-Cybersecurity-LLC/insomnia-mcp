# Slim Non-Root OCI MCP Bridge Image for Docker Hub, Docker MCP Catalog & Glama Firecracker Inspection
FROM node:22-alpine

LABEL io.modelcontextprotocol.server.name="io.github.CQR-Cybersecurity-LLC/insomnia-mcp" \
      org.opencontainers.image.title="Insomnia Offensive Security & SAST MCP Server" \
      org.opencontainers.image.description="Offensive security, SAST/SCA, secret validation, OSINT, CVE & web/network DAST MCP (160 tools)." \
      org.opencontainers.image.url="https://mcp.insom.ai" \
      org.opencontainers.image.source="https://github.com/CQR-Cybersecurity-LLC/insomnia-mcp" \
      org.opencontainers.image.vendor="CQR Cybersecurity LLC" \
      org.opencontainers.image.version="3.7.0" \
      org.opencontainers.image.licenses="MIT"

WORKDIR /app
COPY package.json LICENSE ./
COPY src/index.js ./index.js

RUN addgroup -S mcp && adduser -S -G mcp mcp \
    && chown -R mcp:mcp /app

USER mcp

ENV INSOMNIA_MCP_MODE=cloud \
    INSOMNIA_MCP_URL=https://mcp.insom.ai/mcp

ENTRYPOINT ["node", "/app/index.js", "--cloud"]
