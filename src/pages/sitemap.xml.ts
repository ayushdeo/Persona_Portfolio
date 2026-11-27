import type { APIRoute } from "astro";
import { nav } from "../data/profile";

// Lists every page for search engines; submit this URL in Google Search Console.
export const GET: APIRoute = ({ site }) => {
    const today = new Date().toISOString().slice(0, 10);
    const urls = nav
        .map((n, i) => {
            const loc = new URL(n.href.endsWith("/") ? n.href : `${n.href}/`, site).href;
            const priority = i === 0 ? "1.0" : n.href.includes("/research") ? "0.9" : "0.7";
            return `  <url><loc>${loc}</loc><lastmod>${today}</lastmod><priority>${priority}</priority></url>`;
        })
        .join("\n");
    const resume = new URL(`${import.meta.env.BASE_URL}/resume.pdf`, site).href;
    return new Response(
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n  <url><loc>${resume}</loc><lastmod>${today}</lastmod><priority>0.5</priority></url>\n</urlset>\n`,
        { headers: { "Content-Type": "application/xml" } },
    );
};
