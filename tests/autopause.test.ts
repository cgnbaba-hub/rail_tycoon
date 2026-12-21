import { describe, expect, it } from 'vitest';
import { AutoPause } from '../src/ui/autopause';

describe('AutoPause', () => {
  it('running -> hidden -> visible resumes at the previous speed', () => {
    const a = new AutoPause();
    expect(a.onHidden(3)).toBe(0);
    expect(a.active).toBe(true);
    expect(a.onVisible(0)).toBe(3);
    expect(a.active).toBe(false);
  });
  it('manually paused -> hidden -> visible stays paused', () => {
    const a = new AutoPause();
    expect(a.onHidden(0)).toBeNull();
    expect(a.onVisible(0)).toBeNull();
  });
  it('repeated tab switches leave no stale state', () => {
    const a = new AutoPause();
    a.onHidden(2);
    expect(a.onHidden(0)).toBeNull();
    expect(a.onVisible(0)).toBe(2);
    expect(a.onVisible(2)).toBeNull();
    expect(a.onHidden(2)).toBe(0);
    expect(a.onVisible(0)).toBe(2);
  });
  it('a speed change while hidden cancels the auto-resume', () => {
    const a = new AutoPause();
    a.onHidden(4);
    a.onSpeedChanged();
    expect(a.onVisible(0)).toBeNull();
  });
  it('does not resume if the game is no longer paused', () => {
    const a = new AutoPause();
    a.onHidden(2);
    expect(a.onVisible(1)).toBeNull();
  });
});
