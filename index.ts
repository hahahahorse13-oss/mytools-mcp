import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerCoreTools } from "./core.js";

export function registerAllTools(server: McpServer) {
  registerCoreTools(server);
  // Add future modules here, e.g. registerFileTools(server), registerGameTools(server).
}
