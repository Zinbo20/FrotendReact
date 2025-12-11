"use client"

import { useState, useEffect } from "react"
import { Sun, LogOut, Plus, LayoutGrid, List } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { User, Task } from "@/types"

interface KanbanScreenProps {
  user: User
  onLogout: () => void
}

export default function KanbanScreen({ user, onLogout }: KanbanScreenProps) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [viewMode, setViewMode] = useState<"kanban" | "list">("kanban")
  const [showNewTaskDialog, setShowNewTaskDialog] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // Load tasks from localStorage
    const savedTasks = localStorage.getItem(`sunflow_tasks_${user.id}`)
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks))
      } catch (e) {
        console.error("Failed to load tasks")
      }
    }
    setMounted(true)
  }, [user.id])

  const saveTasks = (newTasks: Task[]) => {
    setTasks(newTasks)
    localStorage.setItem(`sunflow_tasks_${user.id}`, JSON.stringify(newTasks))
  }

  const handleAddTask = (task: Omit<Task, "id" | "userId">) => {
    const newTask: Task = {
      ...task,
      id: Date.now().toString(),
      userId: user.id,
    }
    saveTasks([...tasks, newTask])
    setShowNewTaskDialog(false)
  }

  const handleDeleteTask = (taskId: string) => {
    saveTasks(tasks.filter((t) => t.id !== taskId))
  }

  const handleMoveTask = (taskId: string, newStatus: Task["status"]) => {
    saveTasks(tasks.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t)))
  }

  const handleUpdateTask = (taskId: string, updates: Partial<Task>) => {
    saveTasks(tasks.map((t) => (t.id === taskId ? { ...t, ...updates } : t)))
  }

  if (!mounted) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <Sun className="w-8 h-8 text-primary" strokeWidth={1.5} />
            <h1 className="text-2xl font-bold">SunFlow</h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex gap-2">
              <Button
                variant={viewMode === "kanban" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("kanban")}
              >
                <LayoutGrid className="w-4 h-4 mr-2" />
                Kanban
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("list")}
              >
                <List className="w-4 h-4 mr-2" />
                Lista
              </Button>
            </div>

            <Button
              onClick={() => setShowNewTaskDialog(true)}
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <Plus className="w-4 h-4 mr-2" />
              Nova Tarefa
            </Button>

            <div className="flex items-center gap-3 pl-4 border-l border-border">
              <div className="text-right hidden sm:block">
                <p className="font-medium text-sm">{user.name}</p>
                <p className="text-xs text-muted-foreground">Usuário</p>
              </div>
              <Button variant="ghost" size="sm" onClick={onLogout} title="Sair">
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6">
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Meu Kanban</h2>
          <p className="text-muted-foreground">Organize suas tarefas de forma simples e eficiente</p>
        </div>

      </main>


    </div>
  )
}
