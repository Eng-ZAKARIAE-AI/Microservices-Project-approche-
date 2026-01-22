"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function Home() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const handleDemoLogin = async () => {
    setIsLoading(true)
    try {
      const response = await fetch("http://localhost:3001/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: "demo@example.com",
          password: "demo123456",
        }),
      })

      if (response.ok) {
        const data = await response.json()
        localStorage.setItem("token", data.token)
        localStorage.setItem("user", JSON.stringify(data.user))
        router.push("/dashboard")
      } else {
        alert("Demo user not found. Please create an account or register first.")
      }
    } catch (err) {
      alert("Error logging in. Make sure backend services are running.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Gestion des Congés
          </h1>
          <p className="text-lg text-gray-600">
            Manage your leave requests efficiently
          </p>
        </div>

        {/* Main Card */}
        <Card className="border-0 shadow-xl">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-2xl">Welcome</CardTitle>
            <CardDescription>
              Sign in to manage your leave requests
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <Link href="/login" className="block">
                <Button 
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-6 text-lg font-semibold"
                  disabled={isLoading}
                >
                  Sign In
                </Button>
              </Link>
              
              <Link href="/register" className="block">
                <Button 
                  variant="outline"
                  className="w-full border-indigo-200 text-indigo-600 hover:bg-indigo-50 py-6 text-lg font-semibold"
                  disabled={isLoading}
                >
                  Create Account
                </Button>
              </Link>
            </div>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Or continue as</span>
              </div>
            </div>

            <Button 
              onClick={handleDemoLogin}
              variant="outline"
              className="w-full border-gray-200 text-gray-700 hover:bg-gray-50 py-6"
              disabled={isLoading}
            >
              {isLoading ? "Loading Demo..." : "Demo User"}
            </Button>
          </CardContent>
        </Card>

        {/* Features */}
        <div className="grid grid-cols-3 gap-4 mt-8">
          <div className="text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-2">📅</div>
            <p className="text-sm text-gray-600">Easy Requests</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-2">⚡</div>
            <p className="text-sm text-gray-600">Quick Approval</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-2">📊</div>
            <p className="text-sm text-gray-600">Track History</p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-gray-600">
          <p>© 2026 Gestion des Congés. All rights reserved.</p>
        </div>
      </div>
    </div>
  )
}