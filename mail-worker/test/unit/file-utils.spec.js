import { describe, it, expect } from 'vitest';
import fileUtils from '../../src/utils/file-utils';

describe('fileUtils', () => {
	describe('getExtFileName', () => {
		it('extracts file extension including the dot', () => {
			expect(fileUtils.getExtFileName('photo.jpg')).toBe('.jpg');
			expect(fileUtils.getExtFileName('archive.tar.gz')).toBe('.gz');
			expect(fileUtils.getExtFileName('document.pdf')).toBe('.pdf');
		});

		it('returns empty string when no extension', () => {
			expect(fileUtils.getExtFileName('noext')).toBe('');
			expect(fileUtils.getExtFileName('')).toBe('');
		});

		it('returns empty string for non-string input', () => {
			expect(fileUtils.getExtFileName(null)).toBe('');
			expect(fileUtils.getExtFileName(undefined)).toBe('');
		});
	});

	describe('base64ToDataStr', () => {
		it('strips data URI prefix', () => {
			const input = 'data:image/png;base64,iVBORw0KGgo=';
			expect(fileUtils.base64ToDataStr(input)).toBe('iVBORw0KGgo=');
		});

		it('returns full string if no comma found', () => {
			const input = 'abc123';
			expect(fileUtils.base64ToDataStr(input)).toBe('abc123');
		});
	});

	describe('base64ToUint8Array', () => {
		it('converts base64 string to Uint8Array', () => {
			const base64 = btoa('hello');
			const result = fileUtils.base64ToUint8Array(base64);
			expect(result).toBeInstanceOf(Uint8Array);
			expect(result.length).toBe(5);
			expect(String.fromCharCode(...result)).toBe('hello');
		});

		it('handles empty base64 string', () => {
			const base64 = btoa('');
			const result = fileUtils.base64ToUint8Array(base64);
			expect(result.length).toBe(0);
		});
	});

	describe('base64ToFile', () => {
		it('creates a File from valid base64 image data', () => {
			const base64Data = 'data:image/png;base64,iVBORw0KGgo=';
			const file = fileUtils.base64ToFile(base64Data, 'test-image');
			expect(file).toBeInstanceOf(File);
			expect(file.name).toBe('test-image.png');
			expect(file.type).toBe('image/png');
		});

		it('generates a default filename when none provided', () => {
			const base64Data = 'data:image/jpeg;base64,/9j/4AAQ';
			const file = fileUtils.base64ToFile(base64Data);
			expect(file.name).toMatch(/^image_\d+\.jpeg$/);
		});

		it('throws on invalid base64 data format', () => {
			expect(() => fileUtils.base64ToFile('not-valid-data')).toThrow('Invalid base64 data format');
		});
	});

	describe('getBuffHash', () => {
		it('returns a hex hash string of expected length', async () => {
			const buffer = new TextEncoder().encode('test data');
			const hash = await fileUtils.getBuffHash(buffer);
			expect(typeof hash).toBe('string');
			expect(hash.length).toBe(32); // 16 bytes * 2 hex chars
			expect(hash).toMatch(/^[0-9a-f]+$/);
		});

		it('produces consistent hashes for same input', async () => {
			const buffer = new TextEncoder().encode('consistent');
			const hash1 = await fileUtils.getBuffHash(buffer);
			const hash2 = await fileUtils.getBuffHash(buffer);
			expect(hash1).toBe(hash2);
		});

		it('produces different hashes for different input', async () => {
			const buf1 = new TextEncoder().encode('input1');
			const buf2 = new TextEncoder().encode('input2');
			const hash1 = await fileUtils.getBuffHash(buf1);
			const hash2 = await fileUtils.getBuffHash(buf2);
			expect(hash1).not.toBe(hash2);
		});
	});
});
