# PulseWorks Task Submission

## Files added or changed

- `backend/routes/pulseRoutes.js`: Register, Login, Dashboard, and Analytics APIs.
- `backend/test/pulse.test.js`: Jest and Supertest tests for valid and invalid requests.
- `backend/server.js`: Connects the PulseWorks API routes to the Express application.
- `backend/package.json`: Jest and Nodemon dependency versions.
- `backend/SECURITY_AUDIT.md`: NPM audit and vulnerability explanation.

## API test coverage

The test suite covers:

- Valid and missing-field Register requests.
- Duplicate registration.
- Valid and invalid Login credentials.
- Dashboard access with and without a valid token.
- Analytics access with a valid token and with an invalid token.

## Final verification

- Test suites: **5 passed**
- Tests: **18 passed**
- Initial npm audit: **19 moderate vulnerabilities**
- Final npm audit: **18 moderate vulnerabilities**

## Git push

After reviewing the changes, commit and push them with:

```powershell
git add backend package.json package-lock.json TASK_SUBMISSION.md
git diff --cached --stat
git commit -m "Add PulseWorks API tests and security audit"
git push origin main
```
