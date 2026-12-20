import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type { ViteDevServer } from 'vite';
import { createCms } from 'v0-cms';
import { Content, formatDate } from 'v0-cms/react';
import cmsConfig from './v0-cms.config';

const cms = createCms({ config: cmsConfig });
const blogModuleId = String.fromCharCode(0) + 'virtual:blog-content';

const blogContent = () => ({
  name: 'v0-cms-blog-content',
  resolveId(id: string) {
    return id === 'virtual:blog-content' ? blogModuleId : null;
  },
  async load(id: string) {
    if (id !== blogModuleId) return null;

    const entries = await cms.getEntries('blog');
    const published = entries
      .filter((entry) => entry.data.status === 'published')
      .map(({ slug, title, body, data }) => ({
        slug,
        title,
        bodyHtml: renderToStaticMarkup(React.createElement(Content, { markdown: body })),
        data: { ...data, dateLabel: formatDate(data.date) },
      }));

    return `export default ${JSON.stringify(published)}`;
  },
  configureServer(server: ViteDevServer) {
    server.watcher.add(path.resolve(__dirname, '.v0-cms'));
    server.watcher.on('all', (event, file) => {
      if (!file.includes(`${path.sep}.v0-cms${path.sep}`)) return;

      const module = server.moduleGraph.getModuleById(blogModuleId);
      if (module) server.moduleGraph.invalidateModule(module);
      server.ws.send({ type: 'full-reload' });
    });
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    blogContent(),
    mode === 'development' && componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
