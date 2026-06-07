import { describe, it, expect } from 'vitest';
import BizError from '../../src/error/biz-error';

describe('BizError', () => {
	it('creates an error with message and default code 501', () => {
		const err = new BizError('Something failed');
		expect(err).toBeInstanceOf(Error);
		expect(err).toBeInstanceOf(BizError);
		expect(err.message).toBe('Something failed');
		expect(err.code).toBe(501);
		expect(err.name).toBe('BizError');
	});

	it('creates an error with custom code', () => {
		const err = new BizError('Forbidden', 403);
		expect(err.message).toBe('Forbidden');
		expect(err.code).toBe(403);
	});

	it('is throwable and catchable', () => {
		expect(() => {
			throw new BizError('test error', 400);
		}).toThrow('test error');
	});

	it('has a proper stack trace', () => {
		const err = new BizError('stack test');
		expect(err.stack).toBeDefined();
		expect(err.stack).toContain('BizError');
	});
});
