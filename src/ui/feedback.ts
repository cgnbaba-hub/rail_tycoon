/** Playtest feedback: a plain-text diagnosis of the running game, plus a prefilled GitHub issue link. */

export interface Diagnostics {
  seed: number;
  /** Hand-made map id, if any. */
  layout?: string;
  size: number;
  /** Already formatted, e.g. "Mar 4, 1860". */
  date: string;
  year: number;
  cash: number;
  trains: number;
  stations: number;
  /** 0 = paused, otherwise the speed multiplier. */
  speed: number;
  userAgent: string;
}

export const ISSUE_URL = 'https://github.com/cgnbaba-hub/rail_tycoon/issues/new';

/** Pure: fixed input -> fixed text. */
export function formatDiagnostics(d: Diagnostics): string {
  return [
    `Map: ${d.layout ? `hand-made "${d.layout}"` : `seed ${d.seed}`}`,
    `Map size: ${d.size}x${d.size}`,
    `Date: ${d.date} (year ${d.year})`,
    `Cash: ${Math.round(d.cash)}`,
    `Trains: ${d.trains}`,
    `Stations: ${d.stations}`,
    `Speed: ${d.speed === 0 ? 'paused' : `${d.speed}x`}`,
    `Browser: ${d.userAgent}`,
  ].join('\n');
}

/** Pure: new-issue URL with title and body (diagnosis) URL-encoded. */
export function issueUrl(diagnosis: string): string {
  const body = `**What happened?**\n\n\n---\nDiagnose:\n\`\`\`\n${diagnosis}\n\`\`\``;
  return `${ISSUE_URL}?title=${encodeURIComponent('Playtest-Feedback: ')}&body=${encodeURIComponent(body)}`;
}
