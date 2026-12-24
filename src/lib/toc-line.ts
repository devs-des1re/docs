export type TocRow = { x: number; top: number; bottom: number };

export function tocLine(rows: TocRow[]) {
  let path = "";

  return rows.map(({ x, top, bottom }, index) => {
    const last = rows[index - 1];

    if (!last) {
      path = `M${x} ${top}`;
    } else if (last.x === x) {
      path += `L${x} ${top}`;
    } else {
      const middle = (last.bottom + top) / 2;
      path += `C${last.x} ${middle} ${x} ${middle} ${x} ${top}`;
    }

    const start = path;
    path += `L${x} ${bottom}`;
    return { start, end: path };
  });
}
