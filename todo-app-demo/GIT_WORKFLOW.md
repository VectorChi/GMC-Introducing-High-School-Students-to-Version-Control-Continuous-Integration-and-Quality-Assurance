# Part 1 — Git Workflow Walkthrough

Run these commands from inside the `todo-app-demo` folder. Do this as a
class, in pairs, so the merge-conflict step (Step 4) actually happens.

## 1. Initialize the repo and make the first commit

```
git init
git add .
git commit -m "Initial commit: to-do list app skeleton"
```

## 2. Create a GitHub repo and push

1. On GitHub, create a new empty repository named `todo-app-demo`.
2. Connect and push your local repo:

```
git remote add origin https://github.com/<your-username>/todo-app-demo.git
git branch -M main
git push -u origin main
```

## 3. Develop a feature in an isolated branch

```
git checkout -b feature/priority-field
```

Edit `src/todo.js` so `add()` accepts an optional `priority` argument
(e.g. `add(title, priority = 'normal')`), then update `src/todo.test.js`
with a test for the new behavior.

```
git add src/todo.js src/todo.test.js
git commit -m "Add optional priority field to TodoList.add()"
git push -u origin feature/priority-field
```

Open a Pull Request on GitHub from `feature/priority-field` into `main`
and ask a partner to review it (see `QA_REPORT_TEMPLATE` for what to look
for).

## 4. Simulate and resolve a merge conflict (pair exercise)

1. Partner A and Partner B each branch from `main` and both edit the
   same line of `README.md`.
2. Partner A commits and pushes first — this merges cleanly.
3. When Partner B pushes, GitHub rejects it because their branch is
   behind. Partner B resolves it locally:

```
git pull origin main
```

Git will mark the conflicting section in `README.md` with
`<<<<<<<`, `=======`, and `>>>>>>>` markers. Edit the file to keep the
correct content, remove the markers, then:

```
git add README.md
git commit -m "Merge branch 'main' and resolve README conflict"
git push
```

## 5. Merge the feature branch

Prefer merging via the Pull Request "Merge" button on GitHub so the
review and CI checks are recorded. Locally, the equivalent is:

```
git checkout main
git pull origin main
git merge feature/priority-field
git push origin main
```

## What to submit for Part 1

* The repository URL.
* A commit history showing at least one feature branch and one merge
  (`git log --graph --oneline --all` is a good screenshot).
* A short note on how the merge conflict in Step 4 was resolved.
