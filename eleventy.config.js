export default function (c) {
  c.addPassthroughCopy({ "src/admin": "admin" });
  c.addPassthroughCopy("src/css");
  c.addPassthroughCopy("src/images");
  c.addCollection("posts", (api) =>
    api.getFilteredByGlob("src/posts/*.md")
      .filter((p) => !p.data.borrador)
      .sort((a, b) => b.date - a.date)
  );
  c.addFilter("fecha", (d) =>
    new Intl.DateTimeFormat("es-MX", { dateStyle: "long", timeZone: "UTC" }).format(d));
  c.addFilter("lectura", (t) => Math.max(1, Math.round(String(t).split(/\s+/).length / 200)));
  c.addFilter("deSeccion", (posts, s) => posts.filter((p) => p.data.seccion === s));
  return { dir: { input: "src", includes: "_includes", data: "_data" } };
}
