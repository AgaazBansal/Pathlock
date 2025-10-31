"use client"

import { useState, useEffect } from "react"
import TaskList from "@/components/task-list"
import TaskForm from "@/components/task-form"
import FilterTabs from "@/components/filter-tabs"
import type { Task, FilterType } from "@/types/task"

export default function Page() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [filter, setFilter] = useState<FilterType>("all")
  const [isLoading, setIsLoading] = useState(true)

  // Load tasks from localStorage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks")
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks))
    }
    setIsLoading(false)
  }, [])

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])

  const addTask = (description: string) => {
    const newTask: Task = {
      id: Date.now(),
      description,
      completed: false,
      createdAt: new Date().toISOString(),
    }
    setTasks([newTask, ...tasks])
  }

  const toggleTask = (id: number) => {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)))
  }

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  const getFilteredTasks = () => {
    switch (filter) {
      case "completed":
        return tasks.filter((t) => t.completed)
      case "active":
        return tasks.filter((t) => !t.completed)
      default:
        return tasks
    }
  }

  const filteredTasks = getFilteredTasks()
  const completedCount = tasks.filter((t) => t.completed).length

  if (isLoading) {
    return <div className="h-screen bg-background" />
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/5">
      <div className="container mx-auto max-w-2xl px-4 py-12">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-balance text-4xl font-bold text-foreground md:text-5xl">Task Manager</h1>
          <p className="mt-3 text-muted-foreground">Stay organized and productive with your personal task list</p>
        </div>

        {/* Stats */}
        <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground">Total Tasks</p>
            <p className="text-2xl font-bold text-foreground">{tasks.length}</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground">Completed</p>
            <p className="text-2xl font-bold text-foreground">{completedCount}</p>
          </div>
          <div className="col-span-2 rounded-lg border border-border bg-card p-4 md:col-span-1">
            <p className="text-sm text-muted-foreground">Progress</p>
            <p className="text-2xl font-bold text-foreground">
              {tasks.length === 0 ? "0" : Math.round((completedCount / tasks.length) * 100)}%
            </p>
          </div>
        </div>

        {/* Add Task Form */}
        <TaskForm onAddTask={addTask} />

        {/* Filter Tabs */}
        <FilterTabs currentFilter={filter} onFilterChange={setFilter} />

        {/* Task List */}
        <TaskList
          tasks={filteredTasks}
          onToggleTask={toggleTask}
          onDeleteTask={deleteTask}
          isEmpty={filteredTasks.length === 0}
          filterType={filter}
        />
      </div>
    </main>
  )
}
