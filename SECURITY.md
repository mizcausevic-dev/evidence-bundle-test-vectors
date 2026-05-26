# Security Policy

`evidence-bundle-test-vectors` ships static JSON conformance fixtures and a thin Node loader. No network listener, no remote fetch, no execution of user-supplied code, no secrets.

All vector content is **synthetic**. No real evidence artifacts, customer identifiers, or production hashes are included — every sha256 in this corpus is a fixed-bit placeholder.

## Supported versions

Only the latest tagged release is supported.

## Reporting a vulnerability

Please use GitHub Security Advisories for private disclosure:

- [Open a security advisory](https://github.com/mizcausevic-dev/evidence-bundle-test-vectors/security/advisories/new)

Do not file public issues for security reports.
