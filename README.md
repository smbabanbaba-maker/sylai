# SYBANO AI

SYBANO AI is a Next.js AI workspace.

## Live AI chat setup

The server-side streaming endpoint is available at `POST /api/chat`. It forwards validated chat messages to the OpenAI Chat Completions API. The API key is read only on the server.

1. In Vercel, open project `sylai` -> Settings -> Environment Variables.
2. Add `OPENAI_API_KEY` with your provider key for Production (and Preview if needed).
3. Optionally set `SYBANO_DEFAULT_MODEL` to a model available to your API account.
4. Redeploy the production deployment.

Do not put API keys in client-side code or commit them to GitHub.

## Current implementation boundary

The endpoint is ready, but the current chat screen still needs to be connected to it. Authentication, persistent server-side chat history, file storage, voice, image generation, web search, deep research, projects, plugins, scheduled tasks, billing and admin controls require additional provider credentials, database/storage configuration, product decisions and testing. UI controls must not be represented as working until those integrations are connected and verified.

## Local development

```bash
npm install
npm run dev
```
