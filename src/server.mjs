import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

export function createServer() {
  const server = new McpServer(
    { name: "voxtraltts-mcp", version: "0.1.0" },
    { instructions: "Read-only canonical knowledge for Voxtral TTS (https://voxtraltts.online). Use resources for structured site context, tools for direct lookups, and prompts for ready-made conversation starters. Defer to the official website for live actions." }
  );

  // ----- Resources --------------------------------------------------------

  server.registerResource(
    "voices",
    "site://voxtraltts/voices",
    {
      title: "Voices",
      description: "Supported voices, languages, and TTS modes.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# Voxtral TTS — Voices\n\nExplore Voxtral TTS with API notes, setup guidance, use cases, workflow tips, and FAQ answers for evaluating voice quality, rollout fit, and production risk.\n\n## Site basics\n- Site ID: voxtraltts\n- Website: https://voxtraltts.online\n- Default locale: en\n- Locales: en, de, fr, es-es, es-mx, it, nl, ar, pt-br, pt-pt\n\n## Public feature scope\n- voice\n\n## Official website\nhttps://voxtraltts.online",
        },
      ],
    })
  );

  server.registerResource(
    "faq",
    "site://voxtraltts/faq",
    {
      title: "FAQ",
      description: "Short FAQ generated from public site metadata.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# FAQ\n\n## What is this site?\nExplore Voxtral TTS with API notes, setup guidance, use cases, workflow tips, and FAQ answers for evaluating voice quality, rollout fit, and production risk.\n\n## Where can I get help?\nsupport@voxtraltts.online\n\n## Which site is this?\nvoxtraltts (Voxtral TTS)",
        },
      ],
    })
  );

  server.registerResource(
    "links",
    "site://voxtraltts/links",
    {
      title: "Official Links",
      description: "Canonical URLs to share with users.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# Official Links\n\n- Website: https://voxtraltts.online\n- Support: support@voxtraltts.online",
        },
      ],
    })
  );

  // ----- Tools ------------------------------------------------------------

  server.registerTool(
    "list_voices",
    {
      description: "Return the canonical voice and TTS configuration exposed on the site. (Voxtral TTS)",
      inputSchema: {},
    },
    async () => ({
      content: [
        { type: "text", text: "# Voxtral TTS — Voices\n\nExplore Voxtral TTS with API notes, setup guidance, use cases, workflow tips, and FAQ answers for evaluating voice quality, rollout fit, and production risk.\n\nCanonical website: https://voxtraltts.online" },
      ],
    })
  );

  server.registerTool(
    "get_official_links",
    {
      description: "Return the canonical list of official links for Voxtral TTS (website, support, docs when available).",
      inputSchema: {},
    },
    async () => ({
      content: [
        { type: "text", text: "# Official Links\n\n- Website: https://voxtraltts.online\n- Support: support@voxtraltts.online" },
      ],
    })
  );

  // ----- Prompts ----------------------------------------------------------

  server.registerPrompt(
    "tell_me_about_voxtraltts",
    {
      description: "Summarize what the site is, who it's for, and how it works. — Voxtral TTS",
    },
    async () => ({
      messages: [
        {
          role: "user",
          content: { type: "text", text: "Please summarize what Voxtral TTS (https://voxtraltts.online) is, who it's for, and how it works. Reference the canonical resources at site://voxtraltts/voices and site://voxtraltts/links for accuracy. Be concrete, not generic." },
        },
      ],
    })
  );

  server.registerPrompt(
    "read_aloud_demo_voxtraltts",
    {
      description: "Plan a read-aloud workflow with the site's voices. — Voxtral TTS",
    },
    async () => ({
      messages: [
        {
          role: "user",
          content: { type: "text", text: "I want to read articles aloud using Voxtral TTS (https://voxtraltts.online). Ask me about language and reading style, recommend a voice from site://voxtraltts/voices, and explain the privacy/offline behavior." },
        },
      ],
    })
  );

  return server;
}

export async function startServer() {
  const server = createServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);
}
