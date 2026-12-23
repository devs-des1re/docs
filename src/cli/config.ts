function closingParen(code: string, start: number) {
  let depth = 0;
  let quote = "";

  for (let index = start; index < code.length; index++) {
    const char = code[index];

    if (quote) {
      if (char === "\\") index++;
      else if (char === quote) quote = "";
    } else if (char === '"' || char === "'" || char === "`") {
      quote = char;
    } else if ("([{".includes(char)) {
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
  if (code.includes(`"${layout}"`)) return code;

  const call = /\bdocsTheme\(/.exec(code);
  if (!call) return undefined;

  const open = call.index + call[0].length - 1;
  const close = closingParen(code, open);
  if (close < 0) return undefined;

  const options = code
    .slice(open + 1, close)
    .trim()
    .replace(/,$/, "");

  return `${code.slice(0, open)}(${options || "{}"}, { layout: "${layout}" })${code.slice(close + 1)}`;
}
