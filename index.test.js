import { expect, test } from "vitest";
import { buildBook } from "./test-helpers/build-book.js";

const llmsTxtContent = `# Test Book

## Docs
- [Introduction](https://example.com/)
- [second](https://example.com/second.html)`;

test("Generate llms.txt", () => {
  const output = buildBook({
    pluginDir: __dirname,
    bookJson: {
      title: "Test Book",
      plugins: ["llms-txt"],
      pluginsConfig: {
        "llms-txt": {
          url: "https://example.com",
        },
      },
    },
    files: {
      "README.md": "First page content",
      "second.md": "Second page content",
      "SUMMARY.md":
        "# Summary\n\n* [Introduction](README.md)\n* [second](second.md)",
    },
  });

  expect(output.get("llms.txt")).toEqual(llmsTxtContent);
});
