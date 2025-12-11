"use client"

import { useEffect, useState } from "react"
import LoginScreen from "@/components/login-screen"
import KanbanScreen from "@/components/kanban-screen"
import type { User } from "@/types"

export default function Home() {
  const [user, setUser] = useState<User | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // Load user from localStorage on mount
    const savedUser = localStorage.getItem("sunflow_user")
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
      } catch (e) {
        localStorage.removeItem("sunflow_user")
      }
    }
    setMounted(true)
  }, [])

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser)
    localStorage.setItem("sunflow_user", JSON.stringify(loggedInUser))
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem("sunflow_user")
  }

  if (!mounted) {
    return null
  }

  return user ? <KanbanScreen user={user} onLogout={handleLogout} /> : <LoginScreen onLogin={handleLogin} />
}
