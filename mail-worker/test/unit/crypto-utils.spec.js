import { describe, it, expect } from 'vitest';
import saltHashUtils from '../../src/utils/crypto-utils';

describe('saltHashUtils', () => {
	describe('generateSalt', () => {
		it('generates a base64-encoded salt string', () => {
			const salt = saltHashUtils.generateSalt();
			expect(typeof salt).toBe('string');
			expect(salt.length).toBeGreaterThan(0);
		});

		it('generates different salts on each call', () => {
			const salt1 = saltHashUtils.generateSalt();
			const salt2 = saltHashUtils.generateSalt();
			expect(salt1).not.toBe(salt2);
		});

		it('respects custom length parameter', () => {
			const salt8 = saltHashUtils.generateSalt(8);
			const salt32 = saltHashUtils.generateSalt(32);
			// base64 of 8 bytes < base64 of 32 bytes
			expect(salt8.length).toBeLessThan(salt32.length);
		});
	});

	describe('genRandomPwd', () => {
		it('generates a password of default length 8', () => {
			const pwd = saltHashUtils.genRandomPwd();
			expect(pwd.length).toBe(8);
		});

		it('generates a password of specified length', () => {
			const pwd = saltHashUtils.genRandomPwd(16);
			expect(pwd.length).toBe(16);
		});

		it('contains only alphanumeric characters', () => {
			const pwd = saltHashUtils.genRandomPwd(100);
			expect(pwd).toMatch(/^[A-Za-z0-9]+$/);
		});

		it('generates different passwords on each call', () => {
			const pwd1 = saltHashUtils.genRandomPwd(20);
			const pwd2 = saltHashUtils.genRandomPwd(20);
			expect(pwd1).not.toBe(pwd2);
		});
	});

	describe('hashPassword', () => {
		it('returns an object with salt and hash', async () => {
			const result = await saltHashUtils.hashPassword('mypassword');
			expect(result).toHaveProperty('salt');
			expect(result).toHaveProperty('hash');
			expect(typeof result.salt).toBe('string');
			expect(typeof result.hash).toBe('string');
		});

		it('generates different hashes for same password due to random salt', async () => {
			const r1 = await saltHashUtils.hashPassword('password');
			const r2 = await saltHashUtils.hashPassword('password');
			expect(r1.hash).not.toBe(r2.hash);
			expect(r1.salt).not.toBe(r2.salt);
		});
	});

	describe('genHashPassword', () => {
		it('produces consistent hash for same password + salt', async () => {
			const salt = 'fixed-salt';
			const hash1 = await saltHashUtils.genHashPassword('pw123', salt);
			const hash2 = await saltHashUtils.genHashPassword('pw123', salt);
			expect(hash1).toBe(hash2);
		});

		it('produces different hashes for different passwords', async () => {
			const salt = 'same-salt';
			const hash1 = await saltHashUtils.genHashPassword('passwordA', salt);
			const hash2 = await saltHashUtils.genHashPassword('passwordB', salt);
			expect(hash1).not.toBe(hash2);
		});
	});

	describe('verifyPassword', () => {
		it('returns true when password matches the stored hash', async () => {
			const { salt, hash } = await saltHashUtils.hashPassword('secret');
			const valid = await saltHashUtils.verifyPassword('secret', salt, hash);
			expect(valid).toBe(true);
		});

		it('returns false when password does not match', async () => {
			const { salt, hash } = await saltHashUtils.hashPassword('correct');
			const valid = await saltHashUtils.verifyPassword('wrong', salt, hash);
			expect(valid).toBe(false);
		});
	});
});
