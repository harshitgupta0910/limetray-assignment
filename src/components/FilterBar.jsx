import { useTasks } from '../context/useTasks'

const FILTERS = ['all', 'completed', 'pending']

export default function FilterBar() {
  const { filter, setFilter, completedCount, tasks } = useTasks()

  return (
    <div className="panel-glass rounded-2xl border border-white/50 p-3 shadow-xl shadow-cyan-900/10 dark:border-zinc-700/70 dark:shadow-black/20">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((item) => {
            const active = filter === item
            return (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`rounded-lg px-3 py-2 text-sm font-semibold capitalize transition ${
                  active
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                    : 'bg-white/70 text-zinc-700 hover:bg-white dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700'
                }`}
              >
                {item}
              </button>
            )
          })}
        </div>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
            {completedCount} of {tasks.length} completed
          </p>
        </div>
      </div>
    </div>
  )
}
