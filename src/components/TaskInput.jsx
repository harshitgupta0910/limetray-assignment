import { useState } from 'react'
import toast from 'react-hot-toast'
import { useTasks } from '../context/useTasks'

export default function TaskInput() {
  const { addTask } = useTasks()
  const [title, setTitle] = useState('')

  const trimmedTitle = title.trim()
  const isDisabled = trimmedTitle.length === 0

  const handleSubmit = (event) => {
    event.preventDefault()

    if (isDisabled) {
      return
    }

    const wasAdded = addTask(trimmedTitle)

    if (wasAdded) {
      setTitle('')
      toast.success('Task added to your flow')
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="panel-glass rounded-2xl border border-white/50 p-3 shadow-xl shadow-cyan-900/10 dark:border-zinc-700/70 dark:shadow-black/20"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="What needs to get done today?"
          aria-label="Task title"
          className="w-full rounded-xl border border-zinc-200/80 bg-white/90 px-4 py-3 text-sm font-medium text-zinc-800 outline-none ring-teal-500/70 transition focus:ring-2 dark:border-zinc-600 dark:bg-zinc-900/60 dark:text-zinc-100"
        />
        <button
          type="submit"
          disabled={isDisabled}
          className="rounded-xl bg-gradient-to-r from-teal-600 to-emerald-500 px-5 py-3 text-sm font-bold tracking-wide text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-45"
        >
          Add Task
        </button>
      </div>
      <p className="mt-2 text-left text-xs text-zinc-600 dark:text-zinc-400">
        Press Enter to add quickly.
      </p>
    </form>
  )
}
