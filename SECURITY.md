# Security Policy

## Supported versions

JobTrail has no releases yet. Only the latest `master` is supported.

## Reporting a vulnerability

Please **do not** open a public issue.

Report privately through GitHub:
[**Report a vulnerability**](https://github.com/kalagar/JobTrail/security/advisories/new).

Include steps to reproduce, the impact, and (if you have one) a suggested fix.
You can expect an acknowledgement within 7 days. Once fixed, the advisory is
published with credit to you unless you prefer otherwise.

## Especially relevant

JobTrail promises local-only storage and no network access. Reports of any of
these are treated as security issues:

- the app sending any outgoing request or telemetry;
- user data or uploads ending up in a Git-tracked file;
- path traversal or overwrite through uploaded file names;
- an uploaded file being executed or rendered inside the app.
