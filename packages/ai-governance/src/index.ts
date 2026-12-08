/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * csoai-ai-governance-mcp
 * ═══════════════════════════════════════════════════════════════════════════════
 *
 * Copyright (c) 2026 MEOK AI Labs. All rights reserved.
 * Part of the MEOK AI Labs MCP Ecosystem.
 *
 * License: CC0-1.0 (Creative Commons Zero v1.0 Universal)
 * Build Timestamp: 2026-02-28T12:30:00Z
 * ═══════════════════════════════════════════════════════════════════════════════
 */

import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { handleaigovernanceAssessment } from "./tools/ai-governance-assessment.js";
import { handleaigovernanceScan } from "./tools/ai-governance-scan.js";

const server = new McpServer({
  name: "csoai-ai-governance-mcp",
  version: "1.0.0"
});

const AssessmentShape = {
  target: z.string().describe("Target system, asset, or scope to assess"),
  context: z.string().describe("Operational context and environment details"),
  scope: z.string().describe("Assessment scope (full, targeted, quick)").default("full"),
  framework: z.string().describe("Compliance framework to use").optional()
};

const ScanShape = {
  target: z.string().describe("Target system, network, or asset to scan"),
  depth: z.string().describe("Scan depth (surface, standard, deep)").default("standard"),
  output_format: z.string().describe("Output format (summary, detailed, json)").default("detailed")
};

server.tool("ai_governance_assessment", "Run AI Governance assessment against target", AssessmentShape, handleaigovernanceAssessment);
server.tool("ai_governance_scan", "Run AI Governance scan on target", ScanShape, handleaigovernanceScan);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("csoai-ai-governance-mcp running on stdio");
}

main().catch((error) => {
  console.error("Fatal:", error);
  process.exit(1);
});
