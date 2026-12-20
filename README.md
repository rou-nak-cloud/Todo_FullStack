# Full-Stack Todo Application

A full-stack Todo web application built with React, Tailwind CSS, `react-hook-form`, Axios, and `react-hot-toast` on the frontend, paired with a Node.js/Express and MongoDB/Mongoose backend. It supports creating, viewing, updating, and deleting tasks, case-insensitive duplicate title checks on both creation and updates, inline field-level error feedback, and toast notifications.

## Live Demo

- **Live Link:** [TODO-FS](https://todo-frontend-fs.vercel.app)

## Features

- **Create & View Tasks:** Add new todos from the home view and display the active task list with clean empty-state handling.
- **Edit Tasks via Route Parameter:** Open the edit view/modal by task `id` (`useParams`), pre-populate the existing title with `setValue`, and navigate back to `/` only after a successful update so validation or duplicate errors remain visible in place.
- **Delete Tasks with Confirmation:** Trigger a confirmation modal (`DeleteModal`) before removing a todo from the database.
- **Server-Side Duplicate & Validation Checks:** Prevent duplicate titles (case-insensitive) in both `createTodo` and `updateTodo` (excluding the current document `_id` during updates), surfacing backend `errors` or `message` directly under the corresponding input via `setError` in react hook form.
- **Toast Notifications:** Display real-time feedback using `react-hot-toast` (configurable via the `position` prop on `<Toaster />`).

## Tech Stack

- **Frontend:** React, React Router (`useParams`, `useNavigate`), `react-hook-form`, Axios, Tailwind CSS, `lucide-react`, `react-hot-toast`
- **Backend:** Node.js, Express, MongoDB, Mongoose, Yup

## Project Structure

```text
├── backend/
│   ├── controllers/
│   │   └── updateTodo.js       # Update controller with case-insensitive duplicate check
│   ├── models/
│   │   └── todoSchema.js       # Mongoose Todo schema
│   └── ...                     # Create/read/delete routes, controllers, and validation
└── frontend/
    └── src/
        ├── components/
        │   ├── AddTask.jsx     # Create task form & inline field error display
        │   ├── DeleteModal.jsx # Delete confirmation modal
        │   ├── Footer.jsx      # Footer component
        │   └── TaskShow.jsx    # Todo list rendering & action triggers
        └── pages/
            ├── Home.jsx        # Main todo state, CRUD handlers, and modals
            └── UpdateModal.jsx # Edit form fetching by id with inline error feedback
```
