# Task 5: MongoDB and Mongoose (about 20 minutes)

There is no database to connect to in this task. The tests replace it with fakes,
so you can focus on the code.

**Part A, `models/Note.js`:** finish the schema.
- `title`: text, required, trimmed, 3 to 100 characters
- `content`: text, default empty
- `tags`: a list of text values, default an empty list
- `priority`: only `low`, `medium` or `high`, default `medium`
- The schema must add `createdAt` and `updatedAt` automatically

**Part B, `controllers/noteController.js`:** finish the four functions.
- `getNotes`: newest first, and filter with `?priority=`
- `getNote`: 404 if missing, 400 if the id is badly formed (`CastError`)
- `createNote`: 201 on success, 400 on `ValidationError`, and only save `title`, `content`, `tags`, `priority`
- `deleteNote`: it does not exist yet. Write and export it: 204, or 404 if missing

Do not edit the test file.

Check your work: `npm run test:5`
