import { describe, it, expect } from 'vitest';
import { App } from './App';

describe('App — smoke tests', () => {
  it('exports a component', () => {
    expect(typeof App).toBe('function');
  });
});
