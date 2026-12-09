"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Lock, Mail, Eye, EyeOff, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { getAdminSession, setAdminSession } from "@/components/admin/admin-types"
import { HandUnderline, CraftTape } from "@/components/handmade-marks"

export default function AdminPage() {
  const router = useRouter()
  const { toast } = useToast()

  const [isLoggingIn, setIsLoggingIn] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  })

  useEffect(() => {
    const existing = getAdminSession()
    if (existing) {
      router.replace("/naresh/dashboard")
    }
  }, [router])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setCredentials((prev) => ({ ...prev, [name]: value }))
    if (errorMessage) setErrorMessage("")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage("")

    if (!credentials.email.trim() || !credentials.password) {
      setErrorMessage("Please enter both your email address and password.")
      return
    }

    setIsLoggingIn(true)

    try {
      const response = await fetch("/api/admin/auth", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: credentials.email.trim(),
          password: credentials.password,
        }),
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        const message = data.error || "Invalid email or password. Please try again."
        setErrorMessage(message)
        toast({
          title: "Login Failed",
          description: message,
          variant: "destructive",
        })
        setIsLoggingIn(false)
        return
      }

      setAdminSession({
        token: data.token,
        user: data.user,
      })

      toast({
        title: "Login Successful",
        description: "Redirecting to admin dashboard...",
      })
      router.push("/naresh/dashboard")
    } catch {
      const message = "Unable to reach the authentication service. Please try again."
      setErrorMessage(message)
      toast({
        title: "Authentication Error",
        description: message,
        variant: "destructive",
      })
      setIsLoggingIn(false)
    }
  }

  return (
    <main className="min-h-screen pt-24 pb-16 bg-surface-subtle khadi-ruled flex items-center justify-center px-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2.5">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-organic-sm bg-highlight border border-dashed border-highlight-stroke/60 text-highlight-foreground shadow-card mb-1">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </div>
          <h1 className="type-h2 text-foreground">
            <span className="relative inline-block">
              <span>Admin Portal</span>
              <HandUnderline immediate durationMs={820} className="absolute -bottom-1.5 left-0 w-full" />
            </span>
          </h1>
          <p className="type-caption text-muted-foreground pt-1">
            Sign in to manage events, gallery archives, careers, statistics, and inquiries.
          </p>
        </div>

        <div className="relative pt-2">
          <CraftTape position="top-center" />
          <div className="craft-card-featured p-6 sm:p-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {errorMessage && (
                <div
                  role="alert"
                  className="rounded-organic-sm border border-dashed border-destructive/50 bg-destructive-subtle px-4 py-3 text-sm text-destructive font-medium"
                >
                  {errorMessage}
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="admin-email">Email Address</Label>
                <div className="relative">
                  <Mail
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <Input
                    id="admin-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={credentials.email}
                    onChange={handleChange}
                    placeholder="admin@example.com"
                    className="min-h-[44px] pl-10 bg-background border-border-strong rounded-organic-sm"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="admin-password">Password</Label>
                <div className="relative">
                  <Input
                    id="admin-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={credentials.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className="min-h-[44px] pr-12 bg-background border-border-strong rounded-organic-sm"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-0 top-0 flex h-[44px] w-[44px] items-center justify-center text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={isLoggingIn}
                className="w-full min-h-[48px] craft-button bg-primary text-primary-foreground hover:bg-primary-hover font-semibold"
              >
                {isLoggingIn ? "Signing in..." : "Sign In"}
              </Button>
            </form>

            <div className="mt-6 pt-5 border-t border-dashed border-border-strong/60 text-center">
              <p className="text-xs text-muted-foreground">
                Demo credentials: <span className="font-mono text-foreground">admin@example.com</span> /{" "}
                <span className="font-mono text-foreground">password</span>
              </p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return to Public Website
          </Link>
        </div>
      </div>
    </main>
  )
}
