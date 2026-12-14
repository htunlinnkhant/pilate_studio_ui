/**
 * The website is informational only (PRD): visitors navigate and read. Links must stay inside the site, so
 * the type admits only a page path ("/about") or an in-page anchor ("#classes" or "/#classes"). External
 * addresses, `tel:`, `mailto:` and messaging links do not type-check, so they cannot be added by accident.
 */
export type InternalHref = `/${string}` | `#${string}`;
