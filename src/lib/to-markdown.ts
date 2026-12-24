const ELEMENT = 1;
const TEXT = 3;
const SKIP =
  "button, script, style, svg, input[type=radio], .heading-anchor, .krate-tabs-list";
const BLOCK =
  "address, article, blockquote, dd, details, div, dl, dt, figcaption, figure, h1, h2, h3, h4, h5, h6, hr, ol, p, pre, section, summary, table, ul";

function fence(code: string, info: string) {
  let ticks = "```";
  while (code.includes(ticks)) ticks += "`";
  return `${ticks}${info}\n${code.replace(/\n+$/, "")}\n${ticks}`;
}

function indent(text: string, prefix: string, first = prefix) {
  return text
    .split("\n")
    .map((line, index) => {
      const lead = index === 0 ? first : prefix;
      return line ? lead + line : lead.trimEnd();
    })
    .join("\n");
}

function escape(text: string) {
  return text.replace(
    /[\\`*]|~~|(?<!\w)_|_(?!\w)|<(?=[a-z/!?])|&(?=#?\w+;)|\[(?=[^\]]*\]\()/gi,
    "\\$&",
  );
}

function wrap(mark: string, text: string) {
  const content = text.trim();
  if (!content) return text;

  const start = text.slice(0, text.length - text.trimStart().length);
  return `${start}${mark}${content}${mark}${text.slice(text.trimEnd().length)}`;
}

function inlineCode(code: string) {
  const runs = (code.match(/`+/g) || []).map((run) => run.length);
  if (!runs.length) return `\`${code}\``;

  const ticks = "`".repeat(Math.max(2, Math.max(...runs) + 1));
  return `${ticks} ${code} ${ticks}`;
}

function inline(node: Node): string {
  if (node.nodeType === TEXT) {
    return escape((node.textContent || "").replace(/\s+/g, " "));
  }
  if (node.nodeType !== ELEMENT) return "";

  const element = node as Element;
  if (element.matches(SKIP)) return "";

  const text = () => [...element.childNodes].map(inline).join("");

  switch (element.tagName) {
    case "STRONG":
    case "B":
      return wrap("**", text());
    case "EM":
    case "I":
      return wrap("*", text());
    case "DEL":
      return wrap("~~", text());
    case "CODE": {
      return inlineCode(element.textContent || "");
    }
    case "BR":
      return "\n";
    case "A":
      return `[${text()}](${element.getAttribute("href") || ""})`;
    case "IMG":
      return `![${element.getAttribute("alt") || ""}](${element.getAttribute("src") || ""})`;
    case "INPUT":
      return element.hasAttribute("checked") ? "[x]" : "[ ]";
    default:
      return text();
  }
}

function codeBlock(element: Element) {
  const code = element.querySelector("pre code") || element;
  const lang = code.className.match(/language-(\S+)/)?.[1] || "";
  const title = element.querySelector(".krate-code-title")?.textContent;

  return fence(
    code.textContent || "",
    title ? `${lang} title="${title}"` : lang,
  );
}

function list(element: Element) {
  const ordered = element.tagName === "OL";
  const start = Number(element.getAttribute("start") || 1);

  return [...element.children]
    .map((item, index) => {
      const marker = ordered ? `${start + index}. ` : "- ";
      const separator = item.querySelector(":scope > p") ? "\n\n" : "\n";
      return indent(blocks(item, separator), " ".repeat(marker.length), marker);
    })
    .join("\n");
}

function table(element: Element) {
  const rows = [...element.querySelectorAll("tr")].map((row) =>
    [...row.children].map((cell) =>
      blocks(cell, "\n").replace(/\n+/g, "<br>").replace(/\|/g, "\\|"),
    ),
  );
  if (rows.length === 0) return "";

  const line = (cells: string[]) => `| ${cells.join(" | ")} |`;
  const [head, ...body] = rows;

  return [line(head), line(head.map(() => "---")), ...body.map(line)].join(
    "\n",
  );
}

function tabs(element: Element) {
  const labels = [
    ...element.querySelectorAll(
      ":scope > .krate-tabs-list > [role='tab'], :scope > .krate-tabs-list > .krate-tabs-trigger",
    ),
  ].map((tab) => (tab.textContent || "").trim());
  const panels = [...element.querySelectorAll(".krate-tabs-content")].filter(
    (panel) => panel.closest(".krate-tabs") === element,
  );

  return panels
    .map((panel, index) => `**${labels[index] || ""}**\n\n${blocks(panel)}`)
    .join("\n\n");
}

function block(element: Element): string {
  if (element.matches(SKIP)) return "";
  if (element.matches(".krate-code-block")) return codeBlock(element);
  if (element.matches(".krate-tabs")) return tabs(element);
  if (element.matches(".krate-aside")) {
    const title = element.querySelector(".krate-aside-title")?.textContent;
    const body = element.querySelector(".krate-aside-content");
    return indent(
      `**${(title || "Note").trim()}**\n\n${body ? blocks(body) : ""}`,
      "> ",
    );
  }
  if (element.matches(".krate-steps")) {
    return [...element.querySelectorAll(":scope > .krate-step")]
      .map((step, index) => {
        const title = step.querySelector(".krate-step-title")?.textContent;
        const body = step.querySelector(".krate-step-content");
        return `${index + 1}. **${(title || "").trim()}**\n\n${indent(body ? blocks(body) : "", "   ")}`;
      })
      .join("\n\n");
  }

  switch (element.tagName) {
    case "H1":
    case "H2":
    case "H3":
    case "H4":
    case "H5":
    case "H6":
      return `${"#".repeat(Number(element.tagName[1]))} ${inlineAll(element)}`;
    case "P":
      return inlineAll(element);
    case "PRE":
      return codeBlock(element);
    case "UL":
    case "OL":
      return list(element);
    case "BLOCKQUOTE":
      return indent(blocks(element), "> ");
    case "TABLE":
      return table(element);
    case "HR":
      return "---";
    default:
      return blocks(element);
  }
}

function inlineAll(element: Element) {
  return [...element.childNodes].map(inline).join("").trim();
}

function blocks(parent: Element, separator = "\n\n"): string {
  const parts: string[] = [];
  let run = "";

  const flush = () => {
    if (run.trim()) parts.push(run.trim());
    run = "";
  };

  for (const node of parent.childNodes) {
    if (node.nodeType === ELEMENT && (node as Element).matches(BLOCK)) {
      flush();
      const text = block(node as Element);
      if (text) parts.push(text);
    } else {
      run += inline(node);
    }
  }
  flush();

  return parts.join(separator);
}

export function toMarkdown(element: Element) {
  return blocks(element);
}
