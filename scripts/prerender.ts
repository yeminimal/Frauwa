import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import { journalArticles, site } from "../src/data/site";

type RouteMeta = {
  path: string;
  file: string;
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  image?: string;
  imageAlt?: string;
  type?: string;
  publishedTime?: string;
};

const defaultImage = `${site.url}${site.ogImage}`;

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function replaceMeta(html: string, attribute: "name" | "property", key: string, value: string) {
  const pattern = new RegExp(`(<meta\\s+${attribute}="${escapeRegExp(key)}"\\s+content=")[^"]*(")`);
  return html.replace(pattern, `$1${escapeHtml(value)}$2`);
}

function buildRouteHtml(template: string, route: RouteMeta) {
  const image = route.image ?? defaultImage;
  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(route.title)}</title>`);
  html = replaceMeta(html, "name", "description", route.description);
  html = html.replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${route.path === "/" ? `${site.url}/` : `${site.url}${route.path}`}$2`);
  html = html.replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/, `$1${escapeHtml(route.path === "/" ? `${site.url}/` : `${site.url}${route.path}`)}$2`);
  html = replaceMeta(html, "property", "og:title", route.ogTitle ?? route.title);
  html = replaceMeta(html, "property", "og:description", route.ogDescription ?? route.description);
  html = replaceMeta(html, "property", "og:type", route.type ?? "website");
  html = replaceMeta(html, "property", "og:image", image);
  html = replaceMeta(html, "name", "twitter:title", route.ogTitle ?? route.title);
  html = replaceMeta(html, "name", "twitter:description", route.ogDescription ?? route.description);
  html = replaceMeta(html, "name", "twitter:image", image);

  if (route.imageAlt) {
    html = replaceMeta(html, "property", "og:image:alt", route.imageAlt);
  }
  if (route.publishedTime) {
    html = html.replace(
      "</head>",
      `    <meta property="article:published_time" content="${escapeHtml(route.publishedTime)}" />\n  </head>`
    );
  }

  return html;
}

function buildRoutes(): RouteMeta[] {
  return [
    {
      path: "/projects",
      file: "projects.html",
      title: "Our Projects | Frauwa Roofs & Interior Decor",
      description:
        "Explore our portfolio of completed projects featuring premium roofing, interior and exterior décor across Nigeria.",
      ogTitle: "Projects | Frauwa Roofs & Interior Decor",
      ogDescription: "A selection of roofing, interior and exterior projects delivered across Nigeria.",
    },
    {
      path: "/about",
      file: "about.html",
      title: "About Us | Frauwa Roofs & Interior Decor",
      description:
        "Learn more about Frauwa Roofs & Interior Decor — our story, values and commitment to premium roofing, interiors and façades across Nigeria.",
      ogTitle: "About Frauwa Roofs & Interior Decor",
      ogDescription: "A Nigerian roofing and finishes contractor built on craftsmanship, premium materials and clear communication.",
    },
    {
      path: "/journal",
      file: "journal.html",
      title: "Journal | Frauwa Roofs & Interior Decor",
      description:
        "Field notes from Frauwa on roofing, interior finishes and renovations in Nigeria — what to check, what to choose and how good finishes are built to last.",
      ogTitle: "Journal | Frauwa Roofs & Interior Decor",
      ogDescription: "Practical notes from the roof and the workshop.",
    },
    ...journalArticles.map<RouteMeta>((article) => ({
      path: `/journal/${article.slug}`,
      file: `journal/${article.slug}.html`,
      title: `${article.title} | Frauwa Journal`,
      description: article.excerpt,
      ogTitle: article.title,
      ogDescription: article.excerpt,
      image: `${site.url}${article.ogImage}`,
      imageAlt: `${article.title} — Frauwa Journal`,
      type: "article",
      publishedTime: article.dateISO,
    })),
    {
      path: "/privacy-policy",
      file: "privacy-policy.html",
      title: "Privacy Policy | Frauwa Roofs & Interior Decor",
      description: "Frauwa Roofs & Interior Decor privacy policy - how we handle your data and protect your privacy.",
    },
    {
      path: "/terms-of-service",
      file: "terms-of-service.html",
      title: "Terms of Service | Frauwa Roofs & Interior Decor",
      description: "Frauwa Roofs & Interior Decor terms of service - the conditions that govern your use of our services.",
    },
  ];
}

const sitemapMeta: Record<string, { changeFrequency: string; priority: string }> = {
  "/": { changeFrequency: "monthly", priority: "1.0" },
  "/projects": { changeFrequency: "monthly", priority: "0.8" },
  "/about": { changeFrequency: "monthly", priority: "0.7" },
  "/journal": { changeFrequency: "weekly", priority: "0.8" },
  "/privacy-policy": { changeFrequency: "yearly", priority: "0.3" },
  "/terms-of-service": { changeFrequency: "yearly", priority: "0.3" },
};

const defaultSitemapMeta = { changeFrequency: "monthly", priority: "0.6" };

function buildSitemap(routes: RouteMeta[]) {
  const today = new Date().toISOString().slice(0, 10);
  const entries = [{ path: "/", lastmod: today }, ...routes.map((route) => ({ path: route.path, lastmod: route.publishedTime ?? today }))];

  const urls = entries.map(({ path: routePath, lastmod }) => {
    const loc = routePath === "/" ? `${site.url}/` : `${site.url}${routePath}`;
    const meta = sitemapMeta[routePath] ?? defaultSitemapMeta;
    return [
      "  <url>",
      `    <loc>${loc}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      `    <changefreq>${meta.changeFrequency}</changefreq>`,
      `    <priority>${meta.priority}</priority>`,
      "  </url>",
    ].join("\n");
  });

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}

export function prerenderRoutes(): Plugin {
  return {
    name: "frauwa-prerender-routes",
    configureServer(server) {
      server.middlewares.use("/sitemap.xml", (_req, res) => {
        res.setHeader("Content-Type", "application/xml; charset=utf-8");
        res.end(buildSitemap(buildRoutes()));
      });
    },
    closeBundle() {
      const distDir = path.resolve(process.cwd(), "dist");
      const templatePath = path.join(distDir, "index.html");
      if (!fs.existsSync(templatePath)) return;

      const template = fs.readFileSync(templatePath, "utf8");
      const routes = buildRoutes();

      for (const route of routes) {
        const outputPath = path.join(distDir, route.file);
        fs.mkdirSync(path.dirname(outputPath), { recursive: true });
        fs.writeFileSync(outputPath, buildRouteHtml(template, route));
      }

      fs.writeFileSync(path.join(distDir, "sitemap.xml"), buildSitemap(routes));
    },
  };
}
