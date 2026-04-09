import { memo, useState } from 'react'
import { Draggable } from 'react-beautiful-dnd'
import toast from 'react-hot-toast'

function TaskItem({ task, index, onToggle, onDelete }) {
  const [isRemoving, setIsRemoving] = useState(false)

  const handleDelete = () => {
    setIsRemoving(true)
    window.setTimeout(() => {
      onDelete(task.id)
      toast.success('Task deleted')
    }, 210)
  }

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided) => (
        <article
          ref={provided.innerRef}
          {...provided.draggableProps}
          style={provided.draggableProps.style}
          className={`rounded-2xl border border-white/60 bg-white/80 p-3 shadow-lg shadow-zinc-900/5 transition-colors dark:border-zinc-700 dark:bg-zinc-900/70 ${isRemoving ? 'task-exit' : ''}`}
        >
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Drag task"
              className="cursor-grab rounded-md bg-zinc-100 px-2 py-1 text-zinc-500 transition hover:bg-zinc-200 active:cursor-grabbing dark:bg-zinc-800 dark:hover:bg-zinc-700"
              {...provided.dragHandleProps}
            >
              <svg
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <circle cx="6" cy="5" r="1.5" />
                <circle cx="14" cy="5" r="1.5" />
                <circle cx="6" cy="10" r="1.5" />
                <circle cx="14" cy="10" r="1.5" />
                <circle cx="6" cy="15" r="1.5" />
                <circle cx="14" cy="15" r="1.5" />
              </svg>
            </button>

            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => onToggle(task.id)}
              className="h-5 w-5 accent-teal-600"
              aria-label={`Mark ${task.title} as complete`}
            />

            <p
              className={`flex-1 text-left text-sm font-semibold text-zinc-800 dark:text-zinc-100 ${
                task.completed ? 'text-zinc-400 line-through dark:text-zinc-500' : ''
              }`}
            >
              {task.title}
            </p>

            <button
              type="button"
              onClick={handleDelete}
              className="rounded-lg bg-rose-100 px-3 py-2 text-xs font-bold uppercase tracking-wide text-rose-700 transition hover:bg-rose-200 dark:bg-rose-500/20 dark:text-rose-200 dark:hover:bg-rose-500/30"
            >
              Delete
            </button>
          </div>
        </article>
      )}
    </Draggable>
  )
}

export default memo(TaskItem)
