# Codetrain Africa: Coding Assessment

**Time: 2 hours.** Six tasks, each on its own branch.

| Task | Topic | Time guide | Branch |
|------|-------|-----------|--------|
| 1 | HTML and Tailwind | 15 min | `task-1` |
| 2 | JavaScript | 20 min | `task-2` |
| 3 | React | 25 min | `task-3` |
| 4 | Node and Express | 25 min | `task-4` |
| 5 | MongoDB and Mongoose | 20 min | `task-5` |
| 6 | Deployment and code quality | 10 min | `task-6` |

## Before you start
You need [Node.js](https://nodejs.org) version **22.22.2 or later** on 22, or **24.15 or later**,
and Git. Check with `node --version`.

1. On your own GitHub account, create a **new, empty** repository. Do not add a README to it.
2. Download this repository and open the folder in VS Code:
   ```
   git clone https://github.com/codetraintech/codetrain-assessment.git
   cd codetrain-assessment
   ```
3. Point it at **your** repository (change the two names in capitals):
   ```
   git remote rename origin codetrain
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   ```

## Working on a task
Do this for each task. The example is Task 1; change the number for the others.

```
git checkout task-1
npm install
npm run test:1
```

`npm install` is only needed the first time. Read the task's `README.md` inside the
`tasks` folder, change the code until the tests pass, then hand it in:

```
git add .
git commit -m "Task 1"
git push -u origin task-1
```

**Commit before you switch to another task.**

## Handing in
In your exam, each task has its own question. Paste the link to **your** branch for that task:

```
https://github.com/YOUR-USERNAME/YOUR-REPOSITORY/tree/task-1
```

Push at least once at the halfway point, and again at the end.

## Rules
- **The tests are the judge.** You do not run these files with `node`. You run the tests.
- Do not edit any `*.test.js` or `*.test.jsx` file.
- If a task is hard, move on and come back.
- Do not put real passwords, secrets or connection strings in any file.
