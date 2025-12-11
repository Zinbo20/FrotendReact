"use client"

import type React from "react"

import { useState } from "react"
import { Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { User } from "@/types"

interface LoginScreenProps {
  onLogin: (user: User) => void
}

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [isSignUp, setIsSignUp] = useState(false)
  const [name, setName] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!name.trim() || !password.trim()) {
      setError("Por favor, preencha todos os campos")
      return
    }

    if (isSignUp) {
      if (password !== confirmPassword) {
        setError("As senhas não correspondem")
        return
      }
      if (password.length < 6) {
        setError("A senha deve ter pelo menos 6 caracteres")
        return
      }

      // Store user credentials (in production, send to server)
      const users = JSON.parse(localStorage.getItem("sunflow_users") || "[]")
      if (users.find((u: any) => u.name === name)) {
        setError("Este usuário já existe")
        return
      }

      users.push({ id: Date.now().toString(), name, password })
      localStorage.setItem("sunflow_users", JSON.stringify(users))
    } else {
      // Login
      const users = JSON.parse(localStorage.getItem("sunflow_users") || "[]")
      const user = users.find((u: any) => u.name === name && u.password === password)

      if (!user) {
        setError("Usuário ou senha inválidos")
        return
      }

      onLogin({ id: user.id, name: user.name })
      return
    }

    // After signup, switch to login
    setIsSignUp(false)
    setPassword("")
    setConfirmPassword("")
    setError("")
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Left Sidebar */}
      <div className="w-full md:w-1/2 bg-gradient-to-br from-primary to-primary/80 flex flex-col items-center justify-center p-8">
        <Sun className="w-24 h-24 text-primary-foreground mb-6" strokeWidth={1.5} />
        <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground text-center">SunFlow</h1>
        <p className="text-primary-foreground/80 text-center mt-4 max-w-xs">
          Organize suas tarefas de forma simples e eficiente
        </p>
      </div>

      {/* Right Form Panel */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-2">{isSignUp ? "Criar Conta" : "Entrar"}</h2>
            <p className="text-muted-foreground text-sm">
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-1">
                Nome
              </label>
              <Input
                id="name"
                type="text"
                placeholder="Seu nome"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium mb-1">
                Senha
              </label>
              <Input
                id="password"
                type="password"
                placeholder="Sua senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full"
              />
            </div>

            {isSignUp && (
              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium mb-1">
                  Confirmar Senha
                </label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirme sua senha"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full"
                />
              </div>
            )}

            {error && <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-md">{error}</div>}

            <Button type="submit" className="w-full">
              {isSignUp ? "Criar Conta" : "Entrar"}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-muted-foreground text-sm">
              {isSignUp ? "Já tem uma conta?" : "Não tem uma conta?"}{" "}
              <button
                type="button"
                onClick={() => {
                  setIsSignUp(!isSignUp)
                  setError("")
                  setPassword("")
                  setConfirmPassword("")
                }}
                className="text-primary font-medium hover:underline"
              >
                {isSignUp ? "Faça login" : "Cadastre-se"}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
