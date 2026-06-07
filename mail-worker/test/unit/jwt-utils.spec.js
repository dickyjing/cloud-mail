import { describe, it, expect, vi } from 'vitest';
import jwtUtils from '../../src/utils/jwt-utils';

const mockContext = {
	env: { jwt_secret: 'test-secret-key-for-testing' }
};

describe('jwtUtils', () => {
	describe('generateToken', () => {
		it('generates a valid JWT string with 3 parts', async () => {
			const token = await jwtUtils.generateToken(mockContext, { userId: 1 }, 3600);
			const parts = token.split('.');
			expect(parts.length).toBe(3);
		});

		it('includes correct header', async () => {
			const token = await jwtUtils.generateToken(mockContext, { userId: 1 }, 3600);
			const [headerB64] = token.split('.');
			const headerStr = headerB64.replace(/-/g, '+').replace(/_/g, '/');
			const padded = headerStr + '='.repeat((4 - headerStr.length % 4) % 4);
			const header = JSON.parse(atob(padded));
			expect(header.alg).toBe('HS256');
			expect(header.typ).toBe('JWT');
		});

		it('includes payload with iat and exp', async () => {
			const token = await jwtUtils.generateToken(mockContext, { userId: 42 }, 3600);
			const [, payloadB64] = token.split('.');
			const payloadStr = payloadB64.replace(/-/g, '+').replace(/_/g, '/');
			const padded = payloadStr + '='.repeat((4 - payloadStr.length % 4) % 4);
			const payload = JSON.parse(atob(padded));
			expect(payload.userId).toBe(42);
			expect(payload.iat).toBeDefined();
			expect(payload.exp).toBeDefined();
			expect(payload.exp - payload.iat).toBe(3600);
		});

		it('omits exp when expiresInSeconds is not provided', async () => {
			const token = await jwtUtils.generateToken(mockContext, { data: 'test' });
			const [, payloadB64] = token.split('.');
			const payloadStr = payloadB64.replace(/-/g, '+').replace(/_/g, '/');
			const padded = payloadStr + '='.repeat((4 - payloadStr.length % 4) % 4);
			const payload = JSON.parse(atob(padded));
			expect(payload.exp).toBeUndefined();
		});
	});

	describe('verifyToken', () => {
		it('verifies a valid token and returns payload', async () => {
			const token = await jwtUtils.generateToken(mockContext, { userId: 99 }, 3600);
			const payload = await jwtUtils.verifyToken(mockContext, token);
			expect(payload).not.toBeNull();
			expect(payload.userId).toBe(99);
		});

		it('returns null for invalid token format', async () => {
			const result = await jwtUtils.verifyToken(mockContext, 'invalid-token');
			expect(result).toBeNull();
		});

		it('returns null for tampered token', async () => {
			const token = await jwtUtils.generateToken(mockContext, { userId: 1 }, 3600);
			const parts = token.split('.');
			parts[1] = parts[1] + 'tampered';
			const tampered = parts.join('.');
			const result = await jwtUtils.verifyToken(mockContext, tampered);
			expect(result).toBeNull();
		});

		it('returns null for token signed with different secret', async () => {
			const otherContext = { env: { jwt_secret: 'different-secret' } };
			const token = await jwtUtils.generateToken(otherContext, { userId: 1 }, 3600);
			const result = await jwtUtils.verifyToken(mockContext, token);
			expect(result).toBeNull();
		});

		it('returns null for expired token', async () => {
			vi.useFakeTimers();
			const now = Date.now();
			vi.setSystemTime(now);

			const token = await jwtUtils.generateToken(mockContext, { userId: 1 }, 1);

			// Advance time past expiration
			vi.setSystemTime(now + 2000);
			const result = await jwtUtils.verifyToken(mockContext, token);
			expect(result).toBeNull();

			vi.useRealTimers();
		});
	});
});
