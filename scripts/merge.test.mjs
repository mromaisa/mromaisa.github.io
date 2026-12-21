import test from 'node:test';
import assert from 'node:assert';
import { merge } from './merge.mjs';
const repo = { name: 'a', description: 'gh', fork: false };
test('my text wins', () => assert.equal(merge([repo], { a: { description: 'mine' } })[0].description, 'mine'));
test('new repos are not featured', () => assert.equal(merge([repo])[0].featured, false));
test('forks are hidden', () => assert.equal(merge([{ ...repo, fork: true }]).length, 0));
test('unsafe links are dropped', () => assert.equal(merge([{ ...repo, homepage: 'javascript:x' }])[0].demo, ''));
