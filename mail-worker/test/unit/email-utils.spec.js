import { describe, it, expect } from 'vitest';
import emailUtils from '../../src/utils/email-utils';

describe('emailUtils', () => {
	describe('getDomain', () => {
		it('extracts domain from valid email', () => {
			expect(emailUtils.getDomain('user@example.com')).toBe('example.com');
			expect(emailUtils.getDomain('test@sub.domain.org')).toBe('sub.domain.org');
		});

		it('returns empty string for invalid input', () => {
			expect(emailUtils.getDomain('')).toBe('');
			expect(emailUtils.getDomain('no-at-sign')).toBe('');
			expect(emailUtils.getDomain(null)).toBe('');
			expect(emailUtils.getDomain(123)).toBe('');
		});
	});

	describe('getName', () => {
		it('extracts name (local part) from valid email', () => {
			expect(emailUtils.getName('user@example.com')).toBe('user');
			expect(emailUtils.getName('first.last@domain.com')).toBe('first.last');
		});

		it('trims whitespace from email before extracting', () => {
			expect(emailUtils.getName('  user@example.com  ')).toBe('user');
		});

		it('returns empty string for invalid input', () => {
			expect(emailUtils.getName('')).toBe('');
			expect(emailUtils.getName('no-at-sign')).toBe('');
			expect(emailUtils.getName(null)).toBe('');
			expect(emailUtils.getName(42)).toBe('');
		});
	});

	describe('formatText', () => {
		it('returns empty string for falsy input', () => {
			expect(emailUtils.formatText('')).toBe('');
			expect(emailUtils.formatText(null)).toBe('');
			expect(emailUtils.formatText(undefined)).toBe('');
		});

		it('collapses multiple spaces into one', () => {
			expect(emailUtils.formatText('hello   world')).toBe('hello world');
		});

		it('removes zero-width and special whitespace characters', () => {
			expect(emailUtils.formatText('hello\u200Bworld')).toBe('helloworld');
			expect(emailUtils.formatText('test\u00A0value')).toBe('testvalue');
		});

		it('collapses 3+ consecutive newlines into one', () => {
			expect(emailUtils.formatText('a\n\n\n\nb')).toBe('a\nb');
		});

		it('trims leading and trailing whitespace', () => {
			expect(emailUtils.formatText('  hello  ')).toBe('hello');
		});
	});

	describe('htmlToText', () => {
		it('returns empty string for falsy input', () => {
			expect(emailUtils.htmlToText('')).toBe('');
			expect(emailUtils.htmlToText(null)).toBe('');
			expect(emailUtils.htmlToText(undefined)).toBe('');
		});

		it('extracts text content from HTML', () => {
			const html = '<p>Hello <b>World</b></p>';
			expect(emailUtils.htmlToText(html)).toBe('Hello World');
		});

		it('removes script and style elements', () => {
			const html = '<style>body{}</style><script>alert(1)</script><p>Content</p>';
			expect(emailUtils.htmlToText(html)).toBe('Content');
		});

		it('handles full HTML documents with body tag', () => {
			const html = '<html><body><p>Test</p></body></html>';
			expect(emailUtils.htmlToText(html)).toBe('Test');
		});
	});
});
