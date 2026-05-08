<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/373a370f-4e8f-47b3-af34-fa74aff60053

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Run With Docker

### Development (hot reload)

1. Create a `.env` file in the project root with:
   `GEMINI_API_KEY=your_key_here`
2. Start the app with Docker Compose:
   `docker compose up --build`
3. Open:
   `http://localhost:3000`

### Production image

1. Build the production image:
   `docker build -t sportq-dashboard --target prod --build-arg GEMINI_API_KEY=your_key_here .`
2. Run the container:
   `docker run --rm -p 8080:80 sportq-dashboard`
3. Open:
   `http://localhost:8080`

## CI / CD (GitHub Actions)

This repository includes two GitHub Actions workflows:

- `ci.yml` — runs on push and pull requests to `main`; it installs dependencies, runs `npm run lint`, `npm run test`, and `npm run build`.
- `cd.yml` — runs on push to `main`; it builds the Docker image and pushes it to GitHub Container Registry at `ghcr.io/${{ github.repository_owner }}/sportq-dashboard:latest`. To publish, set the repository secret `GEMINI_API_KEY` (and ensure `GITHUB_TOKEN` has package write permissions, which is handled by the workflow permissions).

To enable publishing:

1. Go to your repository Settings → Secrets → Actions and add `GEMINI_API_KEY` with your API key.
2. Push to the `main` branch and the `cd.yml` workflow will build and push the image to GHCR.

