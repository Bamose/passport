import assert from 'node:assert/strict';
import test from 'node:test';
import { errorMessage } from './error-message';

test('reads API error bodies, thrown errors and unknown values', () => {
  assert.equal(errorMessage({ error: 'Check not found' }), 'Check not found');
  assert.equal(
    errorMessage(new TypeError('Failed to fetch')),
    'Failed to fetch',
  );
  assert.equal(errorMessage('404 Not Found\n'), '404 Not Found');
  assert.equal(errorMessage(''), 'Request failed');
  assert.equal(errorMessage(null), 'Request failed');
});

test('shows why a request was invalid', () => {
  const issues = [{ message: 'This PIN is too easy to guess' }];
  assert.equal(
    errorMessage({ error: 'Invalid request', issues }),
    'This PIN is too easy to guess',
  );
  assert.equal(errorMessage({ error: 'Bad', issues: [] }), 'Bad');
});
