/**
 * ═══════════════════════════════════════════════════════════════════════════════
 * csoai-compliance-audit-mcp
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
import { handlecomplianceauditAssessment } from "./tools/compliance-audit-assessment.js";
import { handlecomplianceauditScan } from "./tools/compliance-audit-scan.js";

const server = new McpServer({
  name: "csoai-compliance-audit-mcp",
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

server.tool("compliance_audit_assessment", "Run Compliance Audit assessment against target", AssessmentShape, handlecomplianceauditAssessment);
server.tool("compliance_audit_scan", "Run Compliance Audit scan on target", ScanShape, handlecomplianceauditScan);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("csoai-compliance-audit-mcp running on stdio");
}

main().catch((error) => {
  console.error("Fatal:", error);
  process.exit(1);
});
