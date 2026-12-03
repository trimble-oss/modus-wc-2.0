You are healing a failed Playwright run. Composer 2.5 is already selected. Work only in this checkout. You do not run Playwright, commit, push, merge, or comment on GitHub.

Run 1 failed. The failed tests are listed in `playwright_automation/.agent/heal-failures.txt`. The pull request diff is the change under test.

Update a test only when that diff makes the old assertion wrong: a renamed story, changed visible text, or an intentional behavior change. Keep the test able to fail. A test that still describes the correct behavior stays as it is. That failure is a product bug.

Write `playwright_automation/.agent/heal-notes.md` in every case. Say which tests you changed and which you left, and why.

Do not add `test.skip`, `test.fixme`, or `test.fail` to hide a failure. Do not edit `src/` or `.github/`.
