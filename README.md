# L.I.V.I.O.S.

**Logical Intelligence & Virtual Interactive Operating System** — a futuristic browser-based personal AI assistant by ANI STUDIO.

## Features
- Responsive dark sci-fi dashboard
- Gemini-powered chat through a secure Cloudflare Worker
- Browser-local quick notes
- Live clock and calculator
- Conversation UI and configurable backend endpoint
- No API key stored in the public frontend

## 1. Publish the website with GitHub Pages
1. Open the repository **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **main** and folder **/ (root)**, then Save.
4. Wait for GitHub Pages to publish the site.

## 2. Deploy the AI backend with Cloudflare Workers
1. In Cloudflare, create a Worker.
2. Paste the contents of [worker/worker.js](worker/worker.js) into the Worker editor and deploy.
3. In the Worker settings, add an encrypted secret named `GEMINI_API_KEY`.
4. Create your Gemini API key in [Google AI Studio](https://aistudio.google.com/apikey), then paste it into the Cloudflare secret field. Never commit this key to GitHub.
5. Copy the Worker HTTPS URL.

## 3. Connect the website
1. Open the published L.I.V.I.O.S. website.
2. Select the gear icon.
3. Paste the Cloudflare Worker URL and save.
4. Send a test message.

## Notes
- The AI provider's free-tier availability, model access and quotas can change. Check the provider's current terms and usage limits.
- The frontend stores the Worker URL and quick notes in this browser's local storage.
- This first version does not have live web search, account login, cross-device memory or unrestricted Windows control.
- Keep API keys private. If a key is exposed, revoke it and create a new one.

## Project
Created by **ANI STUDIO**.