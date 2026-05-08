import { describe, it, expect } from 'vitest';
import { CATEGORIES } from '../constants';

/**
 * Selenium-style Component Consistency Test
 * In this environment, we use Vitest for unit & logic testing.
 * This ensures the quiz data integrity before deployment.
 */
describe('Quiz Logic & Data Integrity', () => {
  it('should have football and cricket categories', () => {
    expect(CATEGORIES).toHaveProperty('football');
    expect(CATEGORIES).toHaveProperty('cricket');
  });

  it('football category should have valid questions', () => {
    const football = CATEGORIES.football;
    expect(football.questions.length).toBeGreaterThan(0);
    
    football.questions.forEach(q => {
      expect(q.options.length).toBe(4); // Standard MCQs
      expect(q.correctAnswer).toBeLessThan(4);
      expect(q.text.length).toBeGreaterThan(5);
    });
  });

  it('cricket category should have valid questions', () => {
    const cricket = CATEGORIES.cricket;
    expect(cricket.questions.length).toBeGreaterThan(0);
    
    cricket.questions.forEach(q => {
      expect(q.options.length).toBe(4);
      expect(q.correctAnswer).toBeLessThan(4);
    });
  });
});
