import { Toaster } from 'react-hot-toast'
import FilterBar from './components/FilterBar'
import TaskInput from './components/TaskInput'
import TaskList from './components/TaskList'
import { useTasks } from './context/useTasks'

function App() {
  const { isBooting, theme, toggleTheme } = useTasks()

  if (isBooting) {
    return (
      <main className="mx-auto flex min-h-screen w-full max-w-4xl items-center justify-center px-4">
        <div className="panel-glass rounded-2xl border border-white/60 px-8 py-10 shadow-xl dark:border-zinc-700/80">
          <div className="mx-auto spinner-ring" />
          <p className="mt-4 text-center text-sm font-semibold tracking-wide text-zinc-700 dark:text-zinc-300">
            Loading your tasks...
          </p>
        </div>
      </main>
    )
  }

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            borderRadius: '12px',
            background: '#111827',
            color: '#f9fafb',
            fontWeight: 700,
          },
        }}
      />

      <section className="panel-glass overflow-hidden rounded-3xl border border-white/50 p-5 shadow-2xl shadow-cyan-900/15 dark:border-zinc-700/70 dark:shadow-black/30 sm:p-8">
        <header className="mb-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-teal-700 dark:text-teal-300">
                Advanced Task Manager
              </p>
              <h1 className="mt-2 font-['Sora'] text-3xl font-bold leading-tight text-zinc-900 dark:text-zinc-100 sm:text-4xl">
                Plan better. Move faster.
              </h1>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-bold uppercase tracking-wide text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
            >
              {theme === 'light' ? (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M21 12.79A9 9 0 1 1 11.21 3c0 0 0 0 0 0A7 7 0 0 0 21 12.79z" />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                </svg>
              )}
            </button>
          </div>
          <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
            Add, filter, drag and prioritize your work with a focused experience that feels fast and fluid.
          </p>
        </header>

        <div className="space-y-4">
          <TaskInput />
          <FilterBar />
          <TaskList />
        </div>
      </section>
    </main>
  )
}

export default App
