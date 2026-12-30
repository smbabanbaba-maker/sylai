# SYBANO AI

A responsive AI assistant workspace starter built with Next.js.

## Current status
This commit creates the initial interface foundation: responsive sidebar, chat home screen, recent-conversation placeholders, tool entry points, and settings navigation.

**Important:** AI responses, authentication, persistent chat history, file storage, voice, image generation, plugins, and admin operations are not connected yet. The visible controls currently provide interface/navigation feedback only. They must be connected to real services and tested before production.

## Run locally
```bash
npm install
npm run dev
``

Open http://localhost:3000.

## Planned integrations
- Supabase: authentication, database, storage, row-level security.
- AI provider API: server-side chat and streaming responses.
- Plugin runtime: approved integrations with scoped permissions.
- Voice and image services: provider-backed capabilities.
- Vercel: deployment.

Never commit API keys or secrets. Store them in server-side environment variables and configure them in the hosting provider.
