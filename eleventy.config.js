import { HtmlBasePlugin } from "@11ty/eleventy";

// Macht aus "", "/", "/repo", "repo/" usw. immer "/" bzw. "/repo/"
function normalizePrefix(p) {
  const clean = String(p || "").replace(/^\/+|\/+$/g, "");
  return clean ? `/${clean}/` : "/";
}

export default function (eleventyConfig) {
  // Bilder, CSS und JS unverändert übernehmen
  eleventyConfig.addPassthroughCopy("src/images");
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/js");
  eleventyConfig.addPassthroughCopy("src/downloads");

  // Korrigiert Links, falls die Seite unter einem Unterpfad läuft
  // (z. B. user.github.io/repo/ statt eigener Domain)
  eleventyConfig.addPlugin(HtmlBasePlugin);

  const byOrder = (a, b) => (a.data.order ?? 999) - (b.data.order ?? 999);

  eleventyConfig.addCollection("aktuelles", (api) =>
    api.getFilteredByGlob("src/aktuelles/*.md").sort((a, b) => b.date - a.date)
  );
  eleventyConfig.addCollection("publikationen", (api) =>
    api.getFilteredByGlob("src/publikationen/*.md").sort(byOrder)
  );
  eleventyConfig.addCollection("werdegang", (api) =>
    api.getFilteredByGlob("src/werdegang/*.md").sort(byOrder)
  );
  eleventyConfig.addCollection("videos", (api) =>
    api.getFilteredByGlob("src/videos/*.md").sort(byOrder)
  );

  // Nur Einträge mit "hervorheben: true"
  eleventyConfig.addFilter("hervorgehoben", (items) => items.filter((i) => i.data.hervorheben));
  // Die ersten n Einträge
  eleventyConfig.addFilter("erste", (items, n) => items.slice(0, n));
  // Text mit Leerzeilen in Absätze aufteilen
  eleventyConfig.addFilter("absaetze", (text) => String(text || "").split(/\n\s*\n/).filter(Boolean));

  eleventyConfig.addFilter("year", () => new Date().getFullYear());

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    pathPrefix: normalizePrefix(process.env.PATH_PREFIX),
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
