import { describe, it, expect } from 'vitest';
import domainUtils from '../../src/utils/domain-uitls';

describe('domainUtils', () => {
	describe('toOssDomain', () => {
		it('returns null for falsy input', () => {
			expect(domainUtils.toOssDomain(null)).toBeNull();
			expect(domainUtils.toOssDomain(undefined)).toBeNull();
			expect(domainUtils.toOssDomain('')).toBeNull();
		});

		it('prepends https:// if domain does not start with http', () => {
			expect(domainUtils.toOssDomain('example.com')).toBe('https://example.com');
			expect(domainUtils.toOssDomain('cdn.example.com')).toBe('https://cdn.example.com');
		});

		it('preserves existing http/https prefix', () => {
			expect(domainUtils.toOssDomain('https://example.com')).toBe('https://example.com');
			expect(domainUtils.toOssDomain('http://example.com')).toBe('http://example.com');
		});

		it('removes trailing slash', () => {
			expect(domainUtils.toOssDomain('https://example.com/')).toBe('https://example.com');
			expect(domainUtils.toOssDomain('http://cdn.test.io/')).toBe('http://cdn.test.io');
		});

		it('does not remove trailing slash when domain lacks http prefix', () => {
			// Note: the code only removes trailing slash when domain starts with http
			// because the if(!domain.startsWith('http')) returns early with https:// prepended
			expect(domainUtils.toOssDomain('example.com/')).toBe('https://example.com/');
		});
	});
});
