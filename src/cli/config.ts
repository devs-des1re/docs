const TOKENS =
  /\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\[\s\S]|[^`\\])*`/g;

function withoutComments(code: string) {
  return code.replace(TOKENS, (token) =>
    token.startsWith("/") ? " ".repeat(token.length) : token,
  );
}

function withoutStrings(code: string) {
  return code.replace(TOKENS, (token) => "_".repeat(token.length));
}

function closingParen(code: string, start: number) {
  let depth = 0;

  for (let index = start; index < code.length; index++) {
    const char = code[index];

    if ("([{".includes(char)) {
      depth++;
    } else if (")]}".includes(char)) {
      depth--;
      if (depth === 0) return index;
    } else if (char === "," && depth === 1) {
      const rest = code.slice(index + 1).trimStart();
      if (!rest.startsWith(")")) return -1;
    }
  }

  return -1;
}

export function useLayout(code: string, layout: string) {
  const live = withoutComments(code);
  if (live.includes(`"${layout}"`) || live.includes(`'${layout}'`)) return code;

  const masked = withoutStrings(live);
  const call = /\bdocsTheme\(/.exec(masked);
  if (!call) return undefined;

  const open = call.index + call[0].length;
  const close = closingParen(masked, open - 1);
  if (close < 0) return undefined;

  const options = masked.slice(open, close).trimEnd();
  const end = open + options.replace(/,$/, "").length;
  const added = `${options ? "" : "{}"}, { layout: "${layout}" }`;

  return code.slice(0, end) + added + code.slice(open + options.length);
}
