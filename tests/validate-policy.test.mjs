import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validatePrivacyPolicyHtml } from '../validate-policy.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const indexHtml = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

test('validates production index.html cleanly with all required sections', () => {
  const res = validatePrivacyPolicyHtml(indexHtml);
  assert.equal(res.valid, true, `Expected zero errors, got: ${res.errors.join('; ')}`);
  assert.equal(res.errors.length, 0);
  assert.equal(res.sectionsFound.length, 7);
});

test('rejects empty or non-string input', () => {
  assert.equal(validatePrivacyPolicyHtml('').valid, false);
  assert.equal(validatePrivacyPolicyHtml('   \n  ').valid, false);
  assert.equal(validatePrivacyPolicyHtml(null).valid, false);
});

test('flags missing HTML5 doctype, viewport, and heading', () => {
  const res = validatePrivacyPolicyHtml('<html><body><p>support@example.org</p></body></html>');
  assert.equal(res.valid, false);
  assert.ok(res.errors.some((e) => e.includes('DOCTYPE')));
  assert.ok(res.errors.some((e) => e.includes('viewport')));
  assert.ok(res.errors.some((e) => e.includes('<h1>')));
});

test('fails when a mandatory privacy section is removed', () => {
  const stripped = indexHtml.replace(/Children's Privacy/i, 'Deleted Heading').replace(/children under 13/i, '');
  const res = validatePrivacyPolicyHtml(stripped);
  assert.equal(res.valid, false);
  assert.ok(res.errors.some((e) => e.includes('Children')));
});

test('fails when contact email is missing', () => {
  const noEmail = indexHtml.replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, 'no-email-here');
  const res = validatePrivacyPolicyHtml(noEmail);
  assert.equal(res.valid, false);
  assert.ok(res.errors.some((e) => e.includes('email')));
});

test('rejects unresolved placeholder markers', () => {
  const draft = indexHtml.replace('CraveAI Team', 'TODO replace developer name');
  const res = validatePrivacyPolicyHtml(draft);
  assert.equal(res.valid, false);
  assert.ok(res.errors.some((e) => e.includes('placeholder')));
});
