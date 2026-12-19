import { describe, expect, it } from 'vitest';
import { formatDiagnostics, issueUrl, type Diagnostics } from '../src/ui/feedback';

const base: Diagnostics = {
  seed: 1234,
  size: 128,
  date: 'Mar 4, 1862',
  year: 1862,
  cash: 98765.4,
  trains: 3,
  stations: 5,
  speed: 2,
  userAgent: 'TestAgent/1.0',
};

describe('formatDiagnostics', () => {
  it('formats a seeded map', () => {
    expect(formatDiagnostics(base)).toBe(
      [
        'Map: seed 1234',
        'Map size: 128x128',
        'Date: Mar 4, 1862 (year 1862)',
        'Cash: 98765',
        'Trains: 3',
        'Stations: 5',
        'Speed: 2x',
        'Browser: TestAgent/1.0',
      ].join('\n'),
    );
  });

  it('names hand-made maps and pause', () => {
    const t = formatDiagnostics({ ...base, layout: 'islands', speed: 0 });
    expect(t).toContain('Map: hand-made "islands"');
    expect(t).toContain('Speed: paused');
  });
});

describe('issueUrl', () => {
  it('encodes title and body', () => {
    const u = new URL(issueUrl('Map: seed 1234\nCash: 5'));
    expect(u.origin + u.pathname).toBe('https://github.com/cgnbaba-hub/rail_tycoon/issues/new');
    expect(u.searchParams.get('title')).toContain('Playtest-Feedback');
    expect(u.searchParams.get('body')).toContain('Map: seed 1234\nCash: 5');
  });
});
