# User Management Dashboard

A production-quality React user management dashboard built with React, Vite, and CSS Modules.

## Setup

1. Open terminal in the project folder:
   ```bash
   cd "c:\Users\asus\Downloads\Tacnique(project)"
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the app in the browser:
   - `http://127.0.0.1:5173/`

## Available Scripts

- `npm run dev` - Start the Vite development server.
- `npm run build` - Build the production bundle.
- `npm run preview` - Preview the production build locally.

## Project Structure

- `src/App.jsx` - Main application shell and state management.
- `src/main.jsx` - React root entry point.
- `src/services/userService.js` - API calls to JSONPlaceholder.
- `src/utils/helpers.js` - Sorting, filtering, pagination, validation, and name utilities.
- `src/components/` - UI components and reusable modules.
- `src/styles/` - Global and module-level CSS.

## Features

- Fetches user data from `https://jsonplaceholder.typicode.com/users`
- Responsive user table with sorting and pagination
- Search across first name, last name, email, and department
- Add / edit user modal with validation
- Delete confirmation modal
- Filter popup with apply / reset behavior
- Loading state and empty-state experience
- Professional dashboard styling using CSS Modules

## Development Notes

### Challenges faced

- The app initially failed to render due to a runtime error caused by a delayed `pageCount` declaration and later a duplicate declaration in `App.jsx`.
- JSONPlaceholder does not provide first name, last name, or department, so the app had to normalize the API response and generate a local department mapping.
- Ensuring the filter modal applied its state cleanly required local modal state management instead of immediate global updates.

### Improvements with more time

- Add a dedicated `Pagination` component to encapsulate page controls and reduce repeated logic.
- Implement a real backend or local persistence so new users survive reloads.
- Add unit tests for utilities and integration tests for the main workflows.
- Improve accessibility with better keyboard focus management and ARIA labels.
- Add animations for modal transitions and table row updates.

## Notes

If the page is blank, make sure the Vite dev server is running and refresh the browser. The app is served at `http://127.0.0.1:5173/`.
