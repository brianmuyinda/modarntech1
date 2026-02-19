"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { login, signUp } from "@/lib/auth/actions"
import { toast } from "sonner"

export function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [mode, setMode] = useState<"login" | "signup">("login")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    if (mode === "signup") {
      const result = await signUp(email, password)
      if (result?.error) {
        toast.error(result.error)
      } else {
        toast.success("Account created! Check your email to confirm, then sign in.")
        setMode("login")
      }
      setLoading(false)
    } else {
      const result = await login(email, password)
      if (result?.error) {
        toast.error(result.error)
        setLoading(false)
      }
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6">
      <div className="flex flex-col gap-2">
        <Label htmlFor="login-email">Email</Label>
        <Input
          id="login-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="you@example.com"
          autoComplete="email"
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="login-password">Password</Label>
        <Input
          id="login-password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          placeholder="Your password"
          autoComplete={mode === "signup" ? "new-password" : "current-password"}
          minLength={6}
        />
      </div>

      <Button type="submit" disabled={loading} className="mt-2">
        {loading
          ? mode === "signup" ? "Creating account..." : "Signing in..."
          : mode === "signup" ? "Create Account" : "Sign In"
        }
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        {mode === "login" ? (
          <>
            {"Don't have an account? "}
            <button type="button" onClick={() => setMode("signup")} className="text-primary hover:underline">
              Sign up
            </button>
          </>
        ) : (
          <>
            {"Already have an account? "}
            <button type="button" onClick={() => setMode("login")} className="text-primary hover:underline">
              Sign in
            </button>
          </>
        )}
      </p>
    </form>
  )
}
