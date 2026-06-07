import { describe, it, expect } from 'vitest';
import verifyUtils from '../../src/utils/verify-utils';

describe('verifyUtils', () => {
	describe('isEmail', () => {
		it('returns true for valid email addresses', () => {
			expect(verifyUtils.isEmail('user@example.com')).toBe(true);
			expect(verifyUtils.isEmail('test.name@domain.org')).toBe(true);
			expect(verifyUtils.isEmail('user+tag@sub.domain.co')).toBe(true);
			expect(verifyUtils.isEmail('a@b.cc')).toBe(true);
		});

		it('returns false for invalid email addresses', () => {
			expect(verifyUtils.isEmail('')).toBe(false);
			expect(verifyUtils.isEmail('notanemail')).toBe(false);
			expect(verifyUtils.isEmail('@domain.com')).toBe(false);
			expect(verifyUtils.isEmail('user@')).toBe(false);
			expect(verifyUtils.isEmail('user@.com')).toBe(false);
			expect(verifyUtils.isEmail('user@domain')).toBe(false);
		});
	});

	describe('isDomain', () => {
		it('returns true for valid domains', () => {
			expect(verifyUtils.isDomain('example.com')).toBe(true);
			expect(verifyUtils.isDomain('sub.domain.org')).toBe(true);
			expect(verifyUtils.isDomain('my-site.co.uk')).toBe(true);
		});

		it('returns false for invalid domains', () => {
			expect(verifyUtils.isDomain('')).toBe(false);
			expect(verifyUtils.isDomain('http://example.com')).toBe(false);
			expect(verifyUtils.isDomain('just-a-word')).toBe(false);
			expect(verifyUtils.isDomain('.com')).toBe(false);
			expect(verifyUtils.isDomain('domain.')).toBe(false);
		});
	});
});
