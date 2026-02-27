import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import { join } from 'node:path';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

app.get('/api/github/languages', async (req, res) => {
  const username = String(req.query['username'] ?? '').trim();

  if (!username) {
    res.status(400).json({ message: 'username is required' });
    return;
  }

  try {
    const userResponse = await fetch(`https://api.github.com/users/${username}`);

    if (!userResponse.ok) {
      res.status(userResponse.status).json({ message: 'failed to load github user' });
      return;
    }

    const reposResponse = await fetch(
      `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`,
    );

    if (!reposResponse.ok) {
      res.status(reposResponse.status).json({ message: 'failed to load github repositories' });
      return;
    }

    const user = (await userResponse.json()) as {
      login: string;
      name: string | null;
      email: string | null;
      updated_at: string;
    };

    const repos = (await reposResponse.json()) as Array<{
      name: string;
      language: string | null;
    }>;

    const languages = repos.reduce<Record<string, number>>((acc, repo) => {
      if (!repo.language) {
        return acc;
      }

      acc[repo.language] = (acc[repo.language] ?? 0) + 1;
      return acc;
    }, {});

    res.json({
      username: user.login,
      name: user.name ?? '',
      email: user.email ?? '',
      repos: repos.map((repo) => ({
        name: repo.name,
        language: repo.language ?? 'Unknown',
      })),
      languages,
      updated_at: user.updated_at,
    });
  } catch {
    res.status(500).json({ message: 'internal server error' });
  }
});

/**
 * Serve static files from /browser
 */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

/**
 * Handle all other requests by rendering the Angular application.
 */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) => (response ? writeResponseToNodeResponse(response, res) : next()))
    .catch(next);
});

/**
 * Start the server if this module is the main entry point, or it is ran via PM2.
 * The server listens on the port defined by the `PORT` environment variable, or defaults to 4000.
 */
if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

/**
 * Request handler used by the Angular CLI (for dev-server and during build) or Firebase Cloud Functions.
 */
export const reqHandler = createNodeRequestHandler(app);
