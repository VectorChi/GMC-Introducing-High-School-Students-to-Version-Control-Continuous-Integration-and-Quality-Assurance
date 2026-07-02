# QA Report — To-Do App Demo

*Example report for students to use as a model when they submit their own Part 3 deliverable.*

## 1. Unit Tests Written

All tests live in `src/todo.test.js` and cover the `TodoList` class in `src/todo.js` using Jest.

| # | Test | What it verifies |
|---|------|-------------------|
| 1 | `add() creates a new item with an incrementing id` | Ids assign sequentially; item shape is correct |
| 2 | `add() trims whitespace from the title` | Input is sanitized before storage |
| 3 | `add() throws on an empty or non-string title` | Invalid input is rejected (empty string, whitespace, `undefined`) |
| 4 | `remove() deletes an existing item and returns true` | Deletion works and reports success |
| 5 | `remove() returns false for a nonexistent id` | No crash / silent failure on bad input |
| 6 | `toggleComplete() flips the completed status` | State toggles correctly both directions |
| 7 | `toggleComplete() returns false for a nonexistent id` | Same guard as `remove()` |
| 8 | `list() filters by completed status` | Optional filter argument works |
| 9 | `clear() empties the list and resets the id counter` | Reset behavior is correct, including id counter |

Run with `npm test`. All 9 tests pass locally and in CI.

**Coverage note:** every public method (`add`, `remove`, `toggleComplete`, `list`, `clear`) has at least one happy-path test and one edge-case test. Students extending the app (e.g. adding a `priority` field, per `GIT_WORKFLOW.md`) should add a matching test before opening their PR.

## 2. Linter Findings

Linting uses ESLint (`.eslintrc.json`) with `eslint:recommended` plus stricter rules for this exercise: `eqeqeq`, `no-var`, `prefer-const`, `semi`, and `quotes`.

Example issue caught during development, before the fix landed on `main`:

```js
// BEFORE — flagged by ESLint
function printItem(item) {
  var label = item.completed == true ? "[x]" : "[ ]"
  console.log(label + " " + item.title)
}
```

ESLint output:
```
  2:3   error  Unexpected var, use let or const instead        no-var
  2:23  error  Expected '===' and instead saw '=='              eqeqeq
  2:47  error  Strings must use singlequote                     quotes
  3:41  error  Missing semicolon                                 semi
```

```js
// AFTER — fixed, matches project style
function printItem(item) {
  const label = item.completed === true ? '[x]' : '[ ]';
  console.log(`${label} ${item.title}`);
}
```

Run with `npm run lint`. At time of this report, `npm run lint` returns zero errors and zero warnings on `main`.

**Takeaway for students:** run `npm run lint` *before* pushing, not just in CI — it's faster to fix locally than to wait for a red CI check.

## 3. Code Review Summary

Example pull request used as a model: **"Add optional priority field to `TodoList.add()`"** (`feature/priority-field` → `main`).

Reviewer feedback logged on the PR:

1. *"`add()` now takes a second parameter — add a test for the default value when `priority` is omitted."* → Addressed: added `add() defaults priority to 'normal' when omitted` test.
2. *"Variable name `p` is unclear — rename to `priority`."* → Addressed before merge.
3. *"Consider validating that `priority` is one of a known set of values (e.g. `low`/`normal`/`high`)."* → Logged as a follow-up issue rather than blocking the PR, since it's a scope decision, not a bug.

Outcome: 2 of 3 comments resolved directly in the PR; 1 converted into a tracked follow-up issue. CI (lint + tests, both Node 18.x and 20.x) was green before the PR was merged.

## Summary

* 9 unit tests, all passing, covering every public method including edge cases.
* Linter configured with stricter-than-default rules; one representative issue documented above with before/after.
* One example PR reviewed with three comments, two resolved inline and one tracked separately — demonstrating that not every review comment needs to block a merge.
