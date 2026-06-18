# Local Playwright CLI References

These files are Cornerstone-local guidance. They are intentionally not byte-faithful upstream snapshots.

Use these local references when upstream Playwright CLI examples conflict with repository policy:

- no arbitrary sleeps
- no `networkidle`
- safe auth-state handling
- no committed session-bearing storage state

Byte-faithful upstream snapshots live in `../upstream-references/` for provenance.
