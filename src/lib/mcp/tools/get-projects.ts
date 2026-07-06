import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";

const PROJECTS = [
  {
    id: "data-analysis-dashboard",
    title: "Data Analysis Dashboard",
    description:
      "Interactive dashboards analyzing beverage sales and business KPIs with drill-downs and filters.",
    tags: ["Excel", "Power BI", "Dashboards", "KPIs"],
  },
  {
    id: "ai-animated-story",
    title: "AI Animated Story",
    description:
      "Short animated story produced with AI tooling for narration, visuals, and motion.",
    tags: ["AI", "Video", "Storytelling"],
  },
  {
    id: "amazon-clone",
    title: "Amazon Clone",
    description:
      "E-commerce front-end clone demonstrating product listings, cart, and checkout UI.",
    tags: ["React", "E-commerce", "UI"],
  },
];

export default defineTool({
  name: "get_projects",
  title: "Get portfolio projects",
  description:
    "List Bukola's portfolio projects with titles, descriptions, and tags.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: JSON.stringify(PROJECTS, null, 2) }],
    structuredContent: { projects: PROJECTS },
  }),
});
