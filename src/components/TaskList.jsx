import { DragDropContext, Droppable } from 'react-beautiful-dnd'
import { useCallback } from 'react'
import { useTasks } from '../context/useTasks'
import TaskItem from './TaskItem'

export default function TaskList() {
  const { filteredTasks, filter, toggleTask, deleteTask, reorderTasks } =
    useTasks()

  const handleDragEnd = useCallback(
    (result) => {
      if (!result.destination) {
        return
      }

      if (result.destination.index === result.source.index) {
        return
      }

      reorderTasks({
        sourceIndex: result.source.index,
        destinationIndex: result.destination.index,
        filterType: filter,
      })
    },
    [filter, reorderTasks],
  )

  if (filteredTasks.length === 0) {
    return (
      <section className="panel-glass rounded-2xl border border-dashed border-zinc-300 p-8 text-center dark:border-zinc-600">
        <p className="text-base font-semibold text-zinc-700 dark:text-zinc-300">
          No tasks available
        </p>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          Add your first task and build momentum.
        </p>
      </section>
    )
  }

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Droppable droppableId="task-list">
        {(provided) => (
          <section
            ref={provided.innerRef}
            {...provided.droppableProps}
            className="space-y-3"
          >
            {filteredTasks.map((task, index) => (
              <TaskItem
                key={task.id}
                task={task}
                index={index}
                onToggle={toggleTask}
                onDelete={deleteTask}
              />
            ))}
            {provided.placeholder}
          </section>
        )}
      </Droppable>
    </DragDropContext>
  )
}
