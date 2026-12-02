import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerAllTools } from "./tools/index.js";

export function createMcpServer() {
  const server = new McpServer({
    name: "mytools-mcp",
    version: "1.0.0"
  });
  registerAllTools(server);
  return server;
}
