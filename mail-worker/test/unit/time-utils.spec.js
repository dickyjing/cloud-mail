import { describe, it, expect } from 'vitest';
import { sleep } from '../../src/utils/time-utils';

describe('time-utils', () => {
	describe('sleep', () => {
		it('resolves after the specified time', async () => {
			const start = Date.now();
			await sleep(50);
			const elapsed = Date.now() - start;
			expect(elapsed).toBeGreaterThanOrEqual(40);
		});

		it('returns a promise', () => {
			const result = sleep(1);
			expect(result).toBeInstanceOf(Promise);
		});
	});
});
