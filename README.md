# Advanced Task Manager

A modern task management web app built with React, Vite, and Tailwind CSS.

![Advanced Task Manager UI](./image.png)

This project supports task creation, completion tracking, delete, filtering, theme switching, local storage persistence, drag-and-drop reordering, loading feedback, and toast notifications.

## Live Features

- Add new tasks with Enter key support
- Validation to prevent empty tasks
- Toggle task completion with checkbox
- Delete tasks with smooth fade-out animation
- Filter tasks by All, Completed, and Pending
- Drag-and-drop reordering (up/down)
- Dark mode and light mode toggle with icon button
- Persist tasks and theme in browser localStorage
- Loading spinner on initial app boot
- Responsive UI for desktop and mobile
- Completed task counter
- Empty state when task list is empty
- Toast messages for add and delete actions

## Tech Stack

- React 18
- Vite
- Tailwind CSS v4
- React Context API
- Custom React hooks
- react-beautiful-dnd
- react-hot-toast

## Project Structure

src/
- components/
	- TaskInput.jsx
	- FilterBar.jsx
	- TaskList.jsx
	- TaskItem.jsx
- context/
	- taskContextInstance.js
	- TaskContext.jsx
	- useTasks.js
- hooks/
	- useLocalStorage.js
- App.jsx
- main.jsx
- index.css

## Context Architecture

This app uses a clean three-part Context setup:

- taskContextInstance.js
	- Creates and exports the context object
- TaskContext.jsx
	- Provides global state and actions through TaskProvider
	- Handles tasks, filters, theme, reorder logic, and derived values
- useTasks.js
	- Custom hook wrapper over useContext for simpler component usage
	- Includes a safety guard if used outside provider

This separation improves readability, maintainability, and scalability.

## Getting Started

### 1) Clone the repository

git clone https://github.com/harshitgupta0910/limetray-assignment.git
cd limetray-assignment

### 2) Install dependencies

npm install

### 3) Run development server

npm run dev

Open the local URL shown in terminal, usually:

http://localhost:5173

## Available Scripts

- npm run dev
	- Start local development server
- npm run build
	- Create production build in dist
- npm run preview
	- Preview production build locally
- npm run lint
	- Run ESLint checks

## Design Notes

- Mobile-first responsive layout
- Modern glass-like card styling
- Clean typography and spacing
- Minimal drag interaction for natural up/down movement

## Persistence Behavior

- Tasks are stored under a localStorage key for task data
- Theme preference is stored under a localStorage key for UI mode
- Data remains available after browser refresh

## Performance Considerations

- React.memo used for task item rendering optimization
- useCallback used for event handlers
- useMemo used for filtered list and derived counts

## Known Note

- react-beautiful-dnd is deprecated upstream, but used here intentionally to satisfy assignment requirements and provide stable drag-and-drop behavior.

## Author

Harshit Gupta
