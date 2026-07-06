import { defineMcp } from "@lovable.dev/mcp-js";
import getProjectsTool from "./tools/get-projects";
import getContactTool from "./tools/get-contact";

export default defineMcp({
  name: "bukola-portfolio-mcp",
  title: "Bukola Portfolio MCP",
  version: "0.1.0",
  instructions:
    "Tools for Bukola's portfolio site. Use `get_projects` to list portfolio work, and `get_contact_info` for how to get in touch.",
  tools: [getProjectsTool, getContactTool],
});
