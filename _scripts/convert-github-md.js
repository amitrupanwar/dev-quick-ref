const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const guides = [
  path.join(root, "java", "Java-Quick-Reference-Guide.md"),
  path.join(root, "docker", "Docker-Quick-Reference-Guide.md"),
  path.join(root, "kubernetes", "Kubernetes-Quick-Reference-Guide.md"),
];

function convert(text) {
  text = text.replace(/<style>[\s\S]*?<\/style>\s*/g, "");

  text = text.replace(
    /<div class="cover-page">\s*<img class="cover-logo" src="([^"]+)" alt="([^"]*)" \/>\s*<h1>([^<]+)<\/h1>\s*<p class="cover-author"><strong>Prepared by:<\/strong> ([^<]+)<\/p>\s*<\/div>\s*---\s*/g,
    (_, logo, alt, title, author) =>
      `<p align="center">\n  <img src="${logo}" alt="${alt}" width="320" />\n</p>\n\n# ${title.trim()}\n\n**Prepared by:** ${author.trim()}\n\n---\n\n`
  );

  text = text.replace(
    /<h2 class="no-print-break">Table of Contents<\/h2>\s*<nav class="print-toc">\s*<ol>([\s\S]*?)<\/ol>\s*<\/nav>\s*---\s*/g,
    (_, itemsBlock) => {
      const items = [...itemsBlock.matchAll(/<li><a href="(#[^"]+)">([^<]+)<\/a><\/li>/g)];
      const lines = ["## Table of Contents", ""];
      items.forEach(([ , anchor, label], i) => {
        lines.push(`${i + 1}. [${label.trim()}](${anchor})`);
      });
      lines.push("", "---", "");
      return lines.join("\n");
    }
  );

  text = text.replace(
    /<h2(?:\s+id="([^"]*)")?(?:\s+class="[^"]*")?\s*>([^<]+)<\/h2>/g,
    (_, id, title) => {
      const t = title.trim();
      return id ? `<a id="${id}"></a>\n\n## ${t}\n` : `## ${t}\n`;
    }
  );

  return text;
}

for (const file of guides) {
  const out = convert(fs.readFileSync(file, "utf8"));
  fs.writeFileSync(file, out, "utf8");
  console.log("Converted", path.relative(root, file));
}
