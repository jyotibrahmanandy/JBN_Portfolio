import { defineConfig, loadEnv } from 'vite';
import githubHandler from './api/github.js';

function localApiPlugin() {
  return {
    name: 'local-vercel-api',
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), '');
      if (env.GITHUB_USERNAME && !process.env.GITHUB_USERNAME) {
        process.env.GITHUB_USERNAME = env.GITHUB_USERNAME;
      }
      if (env.GITHUB_TOKEN && !process.env.GITHUB_TOKEN) {
        process.env.GITHUB_TOKEN = env.GITHUB_TOKEN;
      }

      server.middlewares.use('/api/github', async (req, res) => {
        const wrappedRes = {
          statusCode: 200,
          setHeader(name, value) {
            res.setHeader(name, value);
          },
          status(code) {
            this.statusCode = code;
            res.statusCode = code;
            return this;
          },
          json(body) {
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify(body));
          }
        };

        await githubHandler(req, wrappedRes);
      });
    }
  };
}

export default defineConfig({
  plugins: [localApiPlugin()]
});
