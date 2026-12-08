import { createServer as createViteServer } from 'vite';
import { createServer as createApiServer } from '../server/index.js';

async function startDev() {
  const apiPort = Number(process.env.PORT || 5174);
  const apiApp = createApiServer();

  const apiServer = await new Promise((resolve, reject) => {
    const srv = apiApp.listen(apiPort, () => resolve(srv));
    srv.on('error', (err) => {
      if (err && typeof err === 'object' && 'code' in err && err.code === 'EADDRINUSE') {
        reject(
          new Error(
            `Port ${apiPort} is already in use. Stop the existing server or set a different PORT in .env.`
          )
        );
        return;
      }
      reject(err);
    });
  });

  console.log(`Portfolio API server running on http://localhost:${apiPort}`);

  const viteServer = await createViteServer();
  await viteServer.listen();
  viteServer.printUrls();

  let closing = false;
  const shutdown = async () => {
    if (closing) return;
    closing = true;
    await viteServer.close();
    apiServer.close(() => process.exit(0));
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

startDev().catch((err) => {
  console.error('Failed to start dev server:', err instanceof Error ? err.message : err);
  process.exit(1);
});
