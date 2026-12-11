import express from 'express';

const app = express();

const environment = process.env.APP_ENV ?? 'development';

app.get('/', (_request, response) => {
  const version = process.env.APP_VERSION ?? 'development';

  response.type('html').send(`
    <h1>CI/CD Laboratories v1.0.0</h1>
    <h2>The application is running OK on Render.com </h2>
    <h3>Lab.</h3>
    <p>Verified by GitHub Actions. Deployed on Render.com.</p>
    <p>Version ${version}</p>
    <p>Environment ${environment}</p>
  `);
});

app.get('/api/health', (_request, response) => {
  response.json({
    status: 'ok',
    environment,
  });
});

export default app;
