import { describe, expect, it } from 'vitest';
import { formatLastSaved } from '../src/ui/lastsaved';

describe('formatLastSaved', () => {
  it('shows a placeholder before the first save of the session', () => {
    expect(formatLastSaved(null)).toBe('Not saved yet');
  });
  it('formats a fixed time as zero-padded HH:MM', () => {
    expect(formatLastSaved(1, () => ({ h: 9, m: 5 }))).toBe('Last saved: 09:05');
    expect(formatLastSaved(1, () => ({ h: 23, m: 59 }))).toBe('Last saved: 23:59');
  });
  it('uses local time by default', () => {
    const t = new Date(2026, 0, 2, 14, 7).getTime();
    expect(formatLastSaved(t)).toBe('Last saved: 14:07');
  });
});
