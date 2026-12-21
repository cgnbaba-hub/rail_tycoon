/** Pure formatting for the "last saved" indicator (session-only; nothing is persisted). */
export function formatLastSaved(savedAt: number | null, tz?: (t: number) => { h: number; m: number }): string {
  if (savedAt === null) return 'Not saved yet';
  const { h, m } = (tz ?? ((t) => ({ h: new Date(t).getHours(), m: new Date(t).getMinutes() })))(savedAt);
  return `Last saved: ${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}
