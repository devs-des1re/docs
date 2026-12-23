export function formatDate(iso: string, months: string[]) {
  const [year, month, day] = iso.slice(0, 10).split("-");

  return `${Number(day)} ${months[Number(month) - 1]} ${year}`;
}
