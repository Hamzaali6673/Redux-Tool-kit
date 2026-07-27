# Taskly — RTK Query Todos

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL (default `http://localhost:5173`).

## What's implemented

- **RTK Query** (`src/features/api/apiSlice.js`): `getTodos` query hits
  `GET https://dummyjson.com/todos?limit=20`, with `prepareHeaders` attaching
  `Authorization: Bearer <token>` from the auth slice on every request.
- **`/tasks`**: protected route. Uses `useGetTodosQuery()` and renders
  loading, error (with retry), and success states. Each todo is mapped into a
  `TaskCard` showing `id`, `todo`, `completed`, and `userId`, with a **Save**
  button.
- **Auth**: mock sign-in (`src/features/auth/authSlice.js` + `pages/SignIn.jsx`)
  generates a bearer token in Redux state. `/tasks` and `/saved` are wrapped in
  `ProtectedRoute`, redirecting to `/signin` if not signed in.
- **`/saved`**: client-side slice (`src/features/saved/savedSlice.js`) storing
  saved todos in Redux (no backend). `SavedPage` reads from it and lets you
  remove items.

## Swapping in real auth

Replace the mock token generation in `authSlice.signIn` with a real call to
an auth endpoint (e.g. `POST https://dummyjson.com/auth/login`), store the
returned token in state, and `prepareHeaders` will keep attaching it
automatically — no other files need to change.

## Project structure

```
src/
  app/store.js                 # Redux store: auth + saved + api reducers
  features/
    auth/authSlice.js          # mock sign-in, token in state
    api/apiSlice.js            # RTK Query: getTodos w/ Bearer header
    tasks/TasksPage.jsx        # /tasks — loading/error/success UI
    saved/savedSlice.js        # client-side saved todos
    saved/SavedPage.jsx        # /saved — list + remove
  components/
    TaskCard.jsx                # id, todo, completed, userId card
    NavBar.jsx
    ProtectedRoute.jsx
  pages/
    Home.jsx
    SignIn.jsx
  App.jsx
  main.jsx
  index.css
```
