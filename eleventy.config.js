import { HtmlBasePlugin } from "@11ty/eleventy";

export default function (eleventyConfig) {
  // Bilder, CSS und JS unverändert übernehmen
  eleventyConfig.addPassthroughCopy("src/images");
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/js");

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
  eleventyConfig.addCollection("vita", (api) =>
    api.getFilteredByGlob("src/vita/*.md").sort(byOrder)
  );
  eleventyConfig.addCollection("videos", (api) =>
    api.getFilteredByGlob("src/videos/*.md").sort(byOrder)
  );

  // Erster als "Hervorheben" markierter Beitrag in Aktuelles
  eleventyConfig.addFilter("featured", (items) => items.find((i) => i.data.featured) || null);

  eleventyConfig.addFilter("year", () => new Date().getFullYear());

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    pathPrefix: process.env.PATH_PREFIX || "/",
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
