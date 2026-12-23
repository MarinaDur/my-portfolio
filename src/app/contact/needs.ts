/** Options for "I need help with" on the contact form. */
export const NEEDS = ["WordPress", "WooCommerce", "React", "Automation", "QA"];

/** Hidden field only bots fill in. Deliberately not a name browsers autofill (like "company"). */
export const HONEYPOT = "hp_leave_empty";

/** Milliseconds the visitor spent on the form before sending; set by the form on submit. */
export const ELAPSED = "elapsed_ms";

/** Faster than this is a bot — nobody types a project description in under 3 seconds. */
export const MIN_FILL_MS = 3000;
