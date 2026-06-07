import { describe, it, expect } from 'vitest';
import result from '../../src/model/result';

describe('result model', () => {
	describe('ok', () => {
		it('returns success response with data', () => {
			const res = result.ok({ id: 1, name: 'test' });
			expect(res).toEqual({
				code: 200,
				message: 'success',
				data: { id: 1, name: 'test' }
			});
		});

		it('returns null data when no argument is provided', () => {
			const res = result.ok();
			expect(res).toEqual({
				code: 200,
				message: 'success',
				data: null
			});
		});

		it('returns null data for falsy values', () => {
			expect(result.ok(null).data).toBeNull();
			expect(result.ok(undefined).data).toBeNull();
			expect(result.ok(0).data).toBeNull();
			expect(result.ok('').data).toBeNull();
		});

		it('accepts arrays as data', () => {
			const res = result.ok([1, 2, 3]);
			expect(res.data).toEqual([1, 2, 3]);
		});
	});

	describe('fail', () => {
		it('returns error response with default code 500', () => {
			const res = result.fail('Something went wrong');
			expect(res).toEqual({
				code: 500,
				message: 'Something went wrong'
			});
		});

		it('returns error response with custom code', () => {
			const res = result.fail('Not found', 404);
			expect(res).toEqual({
				code: 404,
				message: 'Not found'
			});
		});

		it('does not include data field', () => {
			const res = result.fail('error');
			expect(res).not.toHaveProperty('data');
		});
	});
});
