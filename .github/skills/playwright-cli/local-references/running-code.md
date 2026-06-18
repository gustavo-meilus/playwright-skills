# Running Custom Playwright Code

Use `run-code` for narrow Playwright operations that are not covered by direct `playwright-cli` commands.

Prefer locator actions and web-first assertions. Do not use arbitrary sleeps or `networkidle`.

## Wait For A Specific Response

Use `waitForResponse` only when the response is the meaningful boundary being tested or debugged.

```bash
playwright-cli run-code "async page => {
  const responsePromise = page.waitForResponse(response =>
    response.url().includes('/api/search') &&
    response.status() === 200
  );
  await page.getByRole('button', { name: 'Search' }).click();
  return await responsePromise;
}"
```

## Auth State Safety

Do not commit session-bearing storage state, cookies, headers, credentials, or persistent profile data.

Only save auth state when all of these are true:

- the account is a safe fixture account
- the path is ignored or temporary
- the state is deleted after use
- the test or debug task explicitly needs session reuse

Use a temporary path such as `tmp/playwright-auth/auth.json`.

```bash
playwright-cli run-code "async page => {
  const authPath = 'tmp/playwright-auth/auth.json';
  await page.goto('https://example.com/login');
  await page.getByRole('textbox', { name: 'Email' }).fill(process.env.PW_FIXTURE_EMAIL ?? '');
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.PW_FIXTURE_PASSWORD ?? '');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.waitForURL('**/dashboard');
  await page.context().storageState({ path: authPath });
  return authPath;
}"
```

Review generated files before committing:

```powershell
git status --short
```

If any auth state file appears, remove it or add the correct ignored temporary directory before continuing.
