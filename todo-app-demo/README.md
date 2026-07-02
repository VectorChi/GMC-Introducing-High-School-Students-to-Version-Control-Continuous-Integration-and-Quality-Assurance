# To-Do App Demo

A deliberately small JavaScript project used as the sample codebase for
the Git / CI / QA classroom exercise. Students fork or are given this
starter, then apply version control, CI, and QA practices to it.

## What's here

```
todo-app-demo/
├── src/
│   ├── todo.js        # TodoList class: add, remove, toggleComplete, list, clear
│   └── todo.test.js   # Jest unit tests for TodoList
├── index.js           # small CLI entry point (used as the CI "build/run" check)
├── package.json
├── .eslintrc.json      # linter rules
├── .gitignore
├── .github/workflows/ci.yml   # GitHub Actions pipeline
└── GIT_WORKFLOW.md     # step-by-step Part 1 exercise (branching, PRs, conflicts)
```

## Running it locally

```
npm install
npm start      # runs index.js
npm test       # runs the Jest unit tests
npm run lint   # runs ESLint
```

## How this maps to the assignment

* **Part 1 (Version Control):** follow `GIT_WORKFLOW.md` to initialize
  the repo, push to GitHub, branch, open a PR, and resolve a merge
  conflict with a partner.
* **Part 2 (CI):** `.github/workflows/ci.yml` runs `npm run lint`,
  `npm test`, and `npm start` on every push and pull request against
  `main`, on two Node.js versions. GitHub's built-in check status (and
  email notifications, on by default under a student's GitHub account
  settings) tell them whether the build passed or failed.
* **Part 3 (QA):** `src/todo.test.js` holds the unit tests, `.eslintrc.json`
  defines the style rules, and pull requests are where peer code review
  happens. See `QA_Report` for a worked example of all three.

## Suggested student workflow

1. Read `src/todo.js` to understand the starting feature set.
2. Follow `GIT_WORKFLOW.md` for Part 1.
3. Confirm the CI pipeline is green after the first push (Part 2).
4. Add one new feature (e.g. due dates, priorities, or search) on a
   branch: write the code, write tests for it, run the linter, open a
   PR, and get a peer review before merging (Part 3).
