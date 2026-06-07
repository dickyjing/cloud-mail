import { describe, it, expect } from 'vitest';
import emailMsgTemplate from '../../src/template/email-msg';

describe('emailMsgTemplate', () => {
	const baseEmail = {
		subject: 'Test Subject',
		name: 'Alice',
		sendEmail: 'alice@example.com',
		toEmail: 'bob@example.com',
		text: 'Hello, this is a test email.',
		content: '<p>Hello, this is a test email.</p>'
	};

	it('renders subject as bold HTML', () => {
		const result = emailMsgTemplate(baseEmail, 'hide', 'hide', 'hide');
		expect(result).toContain('<b>Test Subject</b>');
	});

	it('shows sender name only when tgMsgFrom is "only-name"', () => {
		const result = emailMsgTemplate(baseEmail, 'hide', 'only-name', 'hide');
		expect(result).toContain('Alice');
		expect(result).not.toContain('alice@example.com');
	});

	it('shows sender name and email when tgMsgFrom is "show"', () => {
		const result = emailMsgTemplate(baseEmail, 'hide', 'show', 'hide');
		expect(result).toContain('Alice');
		expect(result).toContain('alice@example.com');
	});

	it('shows recipient when tgMsgTo is "show"', () => {
		const result = emailMsgTemplate(baseEmail, 'show', 'show', 'hide');
		expect(result).toContain('bob@example.com');
	});

	it('shows text content when tgMsgText is "show"', () => {
		const result = emailMsgTemplate(baseEmail, 'hide', 'hide', 'show');
		expect(result).toContain('Hello, this is a test email.');
	});

	it('hides text content when tgMsgText is "hide"', () => {
		const result = emailMsgTemplate(baseEmail, 'hide', 'hide', 'hide');
		expect(result).not.toContain('Hello, this is a test email.');
	});

	it('escapes HTML special characters in subject', () => {
		const email = { ...baseEmail, subject: '<script>alert(1)</script>' };
		const result = emailMsgTemplate(email, 'hide', 'hide', 'hide');
		expect(result).toContain('&lt;script&gt;');
		expect(result).not.toContain('<script>');
	});

	it('truncates very long text to fit Telegram limit', () => {
		const longText = 'A'.repeat(5000);
		const email = { ...baseEmail, text: longText };
		const result = emailMsgTemplate(email, 'hide', 'hide', 'show');
		expect(result.length).toBeLessThanOrEqual(3600);
		expect(result).toContain('...');
	});

	it('handles empty/missing email fields gracefully', () => {
		const emptyEmail = {};
		const result = emailMsgTemplate(emptyEmail, 'show', 'show', 'show');
		expect(result).toContain('<b></b>');
	});
});
