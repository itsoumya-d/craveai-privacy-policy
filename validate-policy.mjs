const REQUIRED_SECTIONS = [
  'Information We Collect',
  'How We Use Your Information',
  'Information Sharing',
  'Data Security',
  'Your Rights',
  'Children',
  'Contact Us',
];

const PLACEHOLDER_RX = /\b(TODO|TBD|FIXME|lorem ipsum)\b/i;
const EMAIL_RX = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;

/**
 * Validates that a static privacy policy HTML document meets baseline structure
 * and store-compliance disclosure requirements.
 *
 * @param {string} html
 * @returns {{ valid: boolean, errors: string[], sectionsFound: string[] }}
 */
export function validatePrivacyPolicyHtml(html) {
  if (typeof html !== 'string' || html.trim().length === 0) {
    return {
      valid: false,
      errors: ['HTML document must be a non-empty string'],
      sectionsFound: [],
    };
  }

  const errors = [];
  if (!/<!DOCTYPE\s+html>/i.test(html)) {
    errors.push('Missing <!DOCTYPE html> declaration');
  }
  if (!/<meta[^>]+name=["']viewport["']/i.test(html)) {
    errors.push('Missing responsive viewport meta tag');
  }
  if (!/<title>\s*[^<]+<\/title>/i.test(html)) {
    errors.push('Missing non-empty <title> element');
  }
  if (!/<h1>\s*[^<]+<\/h1>/i.test(html)) {
    errors.push('Missing top-level <h1> heading');
  }
  if (PLACEHOLDER_RX.test(html)) {
    errors.push('Document contains unresolved placeholder text');
  }

  const sectionsFound = [];
  const lower = html.toLowerCase();
  for (const section of REQUIRED_SECTIONS) {
    if (lower.includes(section.toLowerCase())) {
      sectionsFound.push(section);
    } else {
      errors.push(`Missing required policy section: ${section}`);
    }
  }

  if (!EMAIL_RX.test(html)) {
    errors.push('Missing valid contact email address');
  }

  return {
    valid: errors.length === 0,
    errors,
    sectionsFound,
  };
}
