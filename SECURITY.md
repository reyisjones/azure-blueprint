# Security policy

## Reporting a vulnerability

Email **info@techtaris.net** with "Security" in the subject. Please do not open a public issue.

Include what you found, the steps or a small proof of concept to reproduce it, the affected file or page,
and the browser you used. Please give us a reasonable time to fix the problem before you disclose it.

## Scope

Azure Blueprint is a static website: HTML, CSS and JavaScript with no server code, accounts or database.
Reports are most useful for:

- script injection (for example through YAML pasted into the Playground or Practice, the search box or the URL)
- anything that sends data off the reader's device or loads code from another site
- weaknesses in the sample pipelines, scripts or Bicep files that would teach an unsafe practice

## How the site is protected

- A strict Content Security Policy in `index.html`: scripts, styles, fonts and images only from the site
  itself, no inline scripts or styles, no network requests (`connect-src 'none'`), no forms, no plugins.
  When you host the site, also send these headers from the web server: `Content-Security-Policy` with the
  same value plus `frame-ancestors 'none'`, `X-Content-Type-Options: nosniff` and
  `Referrer-Policy: no-referrer`.
- Text from the reader (YAML, job names, search terms) is escaped before it is shown; diagram labels are
  set as text, not HTML. The YAML parser (js-yaml 4.3.2) only builds plain data and runs no code.
- No secrets are needed or stored. The samples sign in to Azure with OpenID Connect (no stored passwords)
  and use placeholder names only.
- Third-party code is limited to the vendored js-yaml file; see `THIRD_PARTY_NOTICES.md` for versions.
