import { describe, expect, it } from 'vitest';

import press from '../press';

describe('press data', () => {
  it('has complete entries with https links and ISO dates', () => {
    expect(press.length).toBeGreaterThan(0);
    for (const item of press) {
      expect(item.title.trim()).not.toBe('');
      expect(item.outlet.trim()).not.toBe('');
      expect(item.summary.trim()).not.toBe('');
      expect(item.url).toMatch(/^https:\/\/.+/);
      expect(item.date).toMatch(/^\d{4}(-\d{2}-\d{2})?$/);
    }
  });

  it('has unique links, newest first', () => {
    expect(new Set(press.map((p) => p.url)).size).toBe(press.length);
    const dates = press.map((p) => p.date);
    expect(dates).toEqual([...dates].sort().reverse());
  });
});
