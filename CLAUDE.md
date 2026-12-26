# Instructions for Claude

Portfolio site built with Vite, React, TypeScript and Tailwind CSS. See `README.md` for the structure, how to edit
content and how to run the project.

## Rules for every task

1. **Keep tests in sync.** When you add, change or remove a feature, update its tests in the same task. Add tests for new
   behaviour, change tests whose expected behaviour changed, and remove tests for removed features. Do not weaken or
   delete a test only to make it pass.
2. **Keep `TEST_CASES.md` in sync.** When a test is added, changed, renamed or removed, update its row, its simple
   description and the counts. Content edits can also change the number of tests, for example a new semester in
   `src/data/teaching.json`.
3. **Update `CHANGELOG.md`.** After completing each instruction from the user, add one very short line under today's
   date, newest first.

Before saying a task is done, run `npm test`, `npm run typecheck` and `npm run lint`, and report any failure.

## Good to know

- Unit tests sit next to the code (`*.test.ts` or `*.test.tsx`). Integration tests are in `src/test/integration/`.
- Take expected values from `@/data` where possible, so content updates do not break the tests.
- Pushing to `main` runs the tests and then deploys the live site.
