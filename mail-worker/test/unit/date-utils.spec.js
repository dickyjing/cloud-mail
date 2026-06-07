import { describe, it, expect } from 'vitest';
import { formatDetailDate, toUtc } from '../../src/utils/date-uitil';

describe('date-utils', () => {
	describe('formatDetailDate', () => {
		it('formats a date into YYYY-MM-DD HH:mm:ss', () => {
			const date = new Date('2024-03-15T10:30:45Z');
			const result = formatDetailDate(date);
			expect(result).toMatch(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/);
		});

		it('formats a timestamp number', () => {
			const ts = new Date('2024-01-01T00:00:00Z').getTime();
			const result = formatDetailDate(ts);
			expect(result).toMatch(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/);
		});

		it('formats a date string', () => {
			const result = formatDetailDate('2024-06-15');
			expect(result).toMatch(/^2024-06-15/);
		});
	});

	describe('toUtc', () => {
		it('returns a dayjs object in UTC', () => {
			const result = toUtc('2024-03-15T10:30:00Z');
			expect(result.format('YYYY-MM-DD HH:mm:ss')).toBe('2024-03-15 10:30:00');
		});

		it('uses current time when no argument provided', () => {
			const result = toUtc();
			expect(result).toBeDefined();
			expect(result.isValid()).toBe(true);
		});

		it('converts non-UTC time to UTC', () => {
			const result = toUtc('2024-03-15T10:30:00+05:00');
			expect(result.format('YYYY-MM-DD HH:mm:ss')).toBe('2024-03-15 05:30:00');
		});
	});
});
