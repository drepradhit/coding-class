// Vercel renders cookie-localized pages on demand. Index the same public
// catalogue as the command palette without relying on prerendered HTML.
import { createIndex } from "pagefind";
import { GET, type SearchItem } from "../src/app/search-index.json/route";
import { LOCALES } from "../src/lib/i18n/locale";

for (const language of LOCALES) {
  const { index, errors } = await createIndex();
  if (!index || errors.length)
    throw new Error(errors.join("\n") || "Pagefind unavailable");
  try {
    const response = GET(
      new Request("http://localhost/search-index.json?lang=" + language),
    );
    const items: SearchItem[] = await response.json();
    if (!items.length)
      throw new Error("Empty search catalogue for " + language);
    for (const { href, title, text, type, track } of items) {
      const result = await index.addCustomRecord({
        url: href,
        language,
        content: [title, track, text].join(" "),
        meta: { title },
        filters: { tipe: [type] },
      });
      if (result.errors.length)
        throw new Error(href + " " + result.errors.join("\n"));
    }
    console.log("Pagefind", language, items.length);
    const output = await index.writeFiles({
      outputPath: "public/pagefind/" + language,
    });
    if (output.errors.length) throw new Error(output.errors.join("\n"));
  } finally {
    await index.deleteIndex();
  }
}
