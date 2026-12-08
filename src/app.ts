import express from 'express';

const app = express();

app.get('/', (_request, response) => {
  const version = process.env.APP_VERSION ?? 'development';

  response.type('html').send(`
    <h1>CI/CD Laboaratories</h1>
    <h2>The application is running.</h2>
    <h3>Lab.</h3>
    <p>Verified by GitHub Actions. Deployed on Render.</p>
    <p>Version ${version}</p>
  `);
});

app.get('/api/health', (_request, response) => {
  response.json({
    status: 'ok',
  });
});

export default app;
