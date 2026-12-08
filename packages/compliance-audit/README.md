# Compliance Audit MCP Server

> Part of the [MEOK AI Labs MCP Platform](https://meok-global.vercel.app/) — MEOK AI Labs

Automated compliance auditing across regulatory frameworks including SOC2, GDPR, HIPAA, and industry standards.

## Installation

```bash
npx @smithery/cli install @meok-labs/compliance-audit
```

## Configuration

Add to your MCP client config:

```json
{
  "mcpServers": {
    "compliance-audit": {
      "command": "npx",
      "args": ["-y", "@meok-labs/compliance-audit"]
    }
  }
}
```

## Features

- AI governance compliance assessment
- Real-time policy validation
- CSOAI standards alignment
- Automated reporting

## License

CC0-1.0 — See [LICENSE](./LICENSE)

## Links

- [Product Page](https://meok-global.vercel.app/mcp/compliance-audit.html)
- [MEOK AI Labs Platform](https://meok-global.vercel.app/)
- [GitHub Repository](https://github.com/meok-global/mcp-servers)
