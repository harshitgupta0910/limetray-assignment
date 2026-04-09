import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import TaskContext from './taskContextInstance'

const TASKS_KEY = 'advanced-task-manager.tasks'
const THEME_KEY = 'advanced-task-manager.theme'

function createTask(title) {
  const safeId =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`

  return {
    id: safeId,
    title,
    completed: false,
    createdAt: Date.now(),
  }
}

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useLocalStorage(TASKS_KEY, [])
  const [theme, setTheme] = useLocalStorage(THEME_KEY, 'light')
  const [filter, setFilter] = useState('all')
  const [isBooting, setIsBooting] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setIsBooting(false), 450)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const addTask = useCallback(
    (rawTitle) => {
      const title = rawTitle.trim()

      if (!title) {
        return false
      }

      setTasks((prevTasks) => [createTask(title), ...prevTasks])
      return true
    },
    [setTasks],
  )

  const toggleTask = useCallback(
    (id) => {
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === id ? { ...task, completed: !task.completed } : task,
        ),
      )
    },
    [setTasks],
  )

  const deleteTask = useCallback(
    (id) => {
      setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id))
    },
    [setTasks],
  )

  const reorderTasks = useCallback(
    ({ sourceIndex, destinationIndex, filterType }) => {
      setTasks((prevTasks) => {
        if (filterType === 'all') {
          const updated = Array.from(prevTasks)
          const [removed] = updated.splice(sourceIndex, 1)
          updated.splice(destinationIndex, 0, removed)
          return updated
        }

        const shouldInclude = (task) =>
          filterType === 'completed' ? task.completed : !task.completed

        const subset = prevTasks.filter(shouldInclude)
        const reorderedSubset = Array.from(subset)
        const [moved] = reorderedSubset.splice(sourceIndex, 1)
        reorderedSubset.splice(destinationIndex, 0, moved)

        let subsetCursor = 0
        return prevTasks.map((task) => {
          if (!shouldInclude(task)) {
            return task
          }

          const nextTask = reorderedSubset[subsetCursor]
          subsetCursor += 1
          return nextTask
        })
      })
    },
    [setTasks],
  )

  const toggleTheme = useCallback(() => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'))
  }, [setTheme])

  const completedCount = useMemo(
    () => tasks.filter((task) => task.completed).length,
    [tasks],
  )

  const filteredTasks = useMemo(() => {
    switch (filter) {
      case 'completed':
        return tasks.filter((task) => task.completed)
      case 'pending':
        return tasks.filter((task) => !task.completed)
      default:
        return tasks
    }
  }, [filter, tasks])

  const value = useMemo(
    () => ({
      tasks,
      filteredTasks,
      filter,
      setFilter,
      theme,
      addTask,
      toggleTask,
      deleteTask,
      reorderTasks,
      completedCount,
      toggleTheme,
      isBooting,
    }),
    [
      tasks,
      filteredTasks,
      filter,
      theme,
      addTask,
      toggleTask,
      deleteTask,
      reorderTasks,
      completedCount,
      toggleTheme,
      isBooting,
    ],
  )

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>
}
