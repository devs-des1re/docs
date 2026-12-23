import type { Feedback } from "../types";

export function feedbackUrl(
  feedback: Feedback,
  page: string,
  helpful: boolean,
) {
  const kind = feedback.discussions ? "discussions/new" : "issues/new";
  const title = `Docs feedback (${helpful ? "helpful" : "not helpful"}): ${page}`;

  return `https://github.com/${feedback.repo}/${kind}?title=${encodeURIComponent(title)}&body=${encodeURIComponent(`Page: ${page}`)}`;
}
