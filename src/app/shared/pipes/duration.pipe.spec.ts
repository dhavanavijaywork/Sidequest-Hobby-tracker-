import { DurationPipe } from './duration.pipe';

describe('DurationPipe', () => {
  const pipe = new DurationPipe();

  it('formats minutes accurately', () => {
    expect(pipe.transform(1)).toBe('1 minute');
    expect(pipe.transform(15)).toBe('15 minutes');
  });

  it('formats exact hours accurately', () => {
    expect(pipe.transform(60)).toBe('1 hour');
    expect(pipe.transform(120)).toBe('2 hours');
  });

  it('formats mixed hours and minutes accurately', () => {
    expect(pipe.transform(90)).toBe('1 hour 30 minutes');
    expect(pipe.transform(125)).toBe('2 hours 5 minutes');
  });

  it('supports short format', () => {
    expect(pipe.transform(20, 'short')).toBe('20m');
    expect(pipe.transform(60, 'short')).toBe('1h');
    expect(pipe.transform(90, 'short')).toBe('1h 30m');
  });

  it('handles null, zero, or negative inputs gracefully', () => {
    expect(pipe.transform(0)).toBe('0 minutes');
    expect(pipe.transform(null)).toBe('0 minutes');
    expect(pipe.transform(-5)).toBe('0 minutes');
  });
});
