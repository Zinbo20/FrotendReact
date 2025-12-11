export interface User {
  id: string
  name: string
}

export interface Task {
  id: string
  title: string
  description: string
  status: "todo" | "in-progress" | "done"
  priority: "low" | "medium" | "high"
  dueDate?: string
  userId: string
}

export interface AuthCredentials {
  name: string
  password: string
}
