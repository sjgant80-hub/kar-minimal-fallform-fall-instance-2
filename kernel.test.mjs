import { test, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import * as K from './kernel.mjs';
import { handleFormSubmission } from './kernel.mjs';

describe('handleFormSubmission', () => {
    it('returns ok:true for valid input', () => {
        const result = handleFormSubmission({ name: 'Test User', email: 'test@example.com' });
        assert.strictEqual(result.ok, true);
    });

    it('returns ok:false for missing fields', () => {
        const result = handleFormSubmission({ name: 'Test User' });
        assert.strictEqual(result.ok, false);
        assert.strictEqual(result.why, 'Missing required fields');
    });

    it('returns ok:false for invalid email format', () => {
        const result = handleFormSubmission({ name: 'Test User', email: 'invalid-email' });
        assert.strictEqual(result.ok, false);
        assert.strictEqual(result.why, 'Invalid email format');
    });

    it('returns ok:false for invalid input type', () => {
        const result = handleFormSubmission('invalid input');
        assert.strictEqual(result.ok, false);
        assert.strictEqual(result.why, 'Invalid input');
    });

    it('returns ok:false for empty input', () => {
        const result = handleFormSubmission({});
        assert.strictEqual(result.ok, false);
        assert.strictEqual(result.why, 'Missing required fields');
    });

    it('returns ok:false for null input', () => {
        const result = handleFormSubmission(null);
        assert.strictEqual(result.ok, false);
        assert.strictEqual(result.why, 'Invalid input');
    });
});
