import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

export function registerCoreTools(server: McpServer) {
  server.registerTool(
    "calculator",
    {
      title: "Calculator",
      description: "Calculates basic arithmetic expressions using two numbers and an operation.",
      inputSchema: {
        a: z.number().finite(),
        b: z.number().finite(),
        operation: z.enum(["add", "subtract", "multiply", "divide"])
      }
    },
    async ({ a, b, operation }) => {
      if (operation === "divide" && b === 0) {
        return { content: [{ type: "text", text: "Error: division by zero." }], isError: true };
      }
      const result = operation === "add" ? a + b
        : operation === "subtract" ? a - b
        : operation === "multiply" ? a * b : a / b;
      return { content: [{ type: "text", text: String(result) }] };
    }
  );

  server.registerTool(
    "system_status",
    {
      title: "Server status",
      description: "Returns basic health information about this MCP service.",
      inputSchema: {}
    },
    async () => ({
      content: [{
        type: "text",
        text: JSON.stringify({
          status: "online",
          uptime_seconds: Math.round(process.uptime()),
          node_version: process.version,
          timestamp: new Date().toISOString()
        }, null, 2)
      }]
    })
  );
}
