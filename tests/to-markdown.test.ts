import { Window } from "happy-dom";
import { describe, expect, it } from "vitest";
import { toMarkdown } from "../src/lib/to-markdown";

function convert(html: string) {
  const { document } = new Window();
  document.body.innerHTML = html;
  return toMarkdown(document.body as unknown as Element);
}

describe("toMarkdown", () => {
  it("converts headings without their anchors", () => {
    expect(
      convert('<h2>Use it<a class="heading-anchor" href="#x">#</a></h2>'),
    ).toBe("## Use it");
  });

  it("converts inline formatting", () => {
    expect(
      convert(
        '<p>A <strong>bold</strong> <a href="/x">link</a> <code>b</code></p>',
      ),
    ).toBe("A **bold** [link](/x) `b`");
  });

  it("keeps the language and title of code blocks", () => {
    expect(
      convert(
        '<div class="krate-code-block"><div class="krate-code-title">a.ts</div><button>Copy</button><pre><code class="language-ts">const a = 1;\n\nb();</code></pre></div>',
      ),
    ).toBe('```ts title="a.ts"\nconst a = 1;\n\nb();\n```');
  });

  it("uses a longer fence around code that contains one", () => {
    expect(convert("<pre><code>```\nx\n```</code></pre>")).toBe(
      "````\n```\nx\n```\n````",
    );
  });

  it("nests lists and keeps task state", () => {
    expect(
      convert(
        '<ul><li>One<ul><li>Two</li></ul></li><li><input type="checkbox" checked> Done</li></ul>',
      ),
    ).toBe("- One\n  - Two\n- [x] Done");
  });

  it("ignores the whitespace between list items", () => {
    expect(
      convert(
        "<ul>\n<li>One\n<ul>\n<li>Two</li>\n</ul>\n</li>\n<li>Three</li>\n</ul>",
      ),
    ).toBe("- One\n  - Two\n- Three");
  });

  it("escapes pipes in tables", () => {
    expect(
      convert(
        "<table><thead><tr><th>A</th></tr></thead><tbody><tr><td>x | y</td></tr></tbody></table>",
      ),
    ).toBe("| A |\n| --- |\n| x \\| y |");
  });

  it("converts callouts to quotes", () => {
    expect(
      convert(
        '<div class="krate-aside"><div class="krate-aside-title"><svg></svg> Tip</div><div class="krate-aside-content"><p>Text</p></div></div>',
      ),
    ).toBe("> **Tip**\n>\n> Text");
  });

  it("includes every tab and ignores the hidden inputs", () => {
    expect(
      convert(
        '<div><input type="radio"><div class="krate-tabs"><div class="krate-tabs-list"><label role="tab">A</label><label role="tab">B</label></div><div class="krate-tabs-content"><p>1</p></div><div class="krate-tabs-content"><p>2</p></div></div></div>',
      ),
    ).toBe("**A**\n\n1\n\n**B**\n\n2");
  });

  it("numbers steps", () => {
    expect(
      convert(
        '<div class="krate-steps"><div class="krate-step"><div class="krate-step-title">Install</div><div class="krate-step-content"><p>Run it</p></div></div></div>',
      ),
    ).toBe("1. **Install**\n\n   Run it");
  });
});
