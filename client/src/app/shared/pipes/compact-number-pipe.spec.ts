import { CompactNumberPipe } from './compact-number-pipe';

describe('CompactNumberPipe', () => {
  const pipe = new CompactNumberPipe();

  it('create an instance', () => {
    expect(pipe).toBeTruthy();
  });

  it('leaves numbers below 1000 as is', () => {
    expect(pipe.transform(999)).toBe('999');
  });

  it('formats thousands with K', () => {
    expect(pipe.transform(1500)).toBe('1.5K');
    expect(pipe.transform(2000)).toBe('2K');
  });

  it('formats millions with M', () => {
    expect(pipe.transform(2_000_000)).toBe('2M');
    expect(pipe.transform(2_500_000)).toBe('2.5M');
  });
});
