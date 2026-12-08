# Security Audit Summary

## Initial audit

- Before fixes: **19 vulnerabilities**
- Severity: 19 moderate
- Main package: `glob`
- Indirect package: `minimatch`
- Main dependency chain: Jest and test reporting packages

## Vulnerability and impact

The `glob` package had moderate vulnerabilities that could allow incorrect or excessive file matching in vulnerable code paths. This can cause denial-of-service behavior or unintended file traversal in tools that process glob patterns. The issues were present through Jest's test tooling and its transitive dependencies.

## Fix attempts

1. Ran `npm audit`.
2. Ran `npm audit fix`.
3. Ran `npm audit fix --force`.
4. Pinned Nodemon to `3.1.11`.
5. Pinned Jest to `29.7.0`.

## Final audit result

- After fixes: **18 moderate vulnerabilities**
- The remaining finding is still mainly from the `glob` dependency chain.
- `npm audit fix --force` suggested a breaking downgrade to Jest 25.0.0, so it was not applied because it would be less reliable for this project.

The one-count reduction and package pinning reduced the dependency state, but the remaining moderate vulnerabilities require a compatible future Jest/transitive dependency update rather than a safe automatic fix.
