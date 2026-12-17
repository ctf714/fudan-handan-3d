import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

function copyDirSync(src: string, dest: string) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirSync(s, d);
    } else {
      fs.copyFileSync(s, d);
    }
  }
}

/**
 * Serves the repository-root `../models` directory at `/models/*` during dev/preview
 * and copies it into `dist/models` on production build — avoiding duplicate GLB files.
 */
function serveRootModels(): Plugin {
  let rootDir = process.cwd();
  let modelsDir = path.resolve(rootDir, '..', 'models');

  const middleware = (req: any, res: any, next: any) => {
    const rawUrl: string = req.url || '';
    if (!rawUrl.startsWith('/models/')) return next();
    const relPath = decodeURIComponent(rawUrl.split('?')[0].slice('/models/'.length));
    const filePath = path.resolve(modelsDir, relPath);
    if (!filePath.startsWith(modelsDir) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      return next();
    }
    if (filePath.endsWith('.glb')) {
      res.setHeader('Content-Type', 'model/gltf-binary');
    } else if (filePath.endsWith('.json')) {
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
    }
    fs.createReadStream(filePath).pipe(res);
  };

  return {
    name: 'serve-root-models',
    configResolved(config) {
      rootDir = config.root;
      modelsDir = path.resolve(rootDir, '..', 'models');
    },
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
    writeBundle(options) {
      const outDir = options.dir ? path.resolve(options.dir) : path.resolve(rootDir, 'dist');
      const distModels = path.join(outDir, 'models');
      if (fs.existsSync(modelsDir)) {
        copyDirSync(modelsDir, distModels);
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), serveRootModels()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
  },
});
