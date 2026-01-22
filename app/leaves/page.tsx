"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface Leave {
  id: string
  startDate: string
  endDate: string
  leaveType: {
    name: string
  }
  status: string
  reason?: string
  createdAt: string
}

export default function MyLeavesPage() {
  const router = useRouter()
  const [leaves, setLeaves] = useState<Leave[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) {
      router.push("/login")
      return
    }

    fetchLeaves()
  }, [router])

  const fetchLeaves = async () => {
    try {
      const response = await fetch("http://localhost:3002/api/leaves", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      })

      if (!response.ok) {
        throw new Error("Failed to fetch leaves")
      }

      const data = await response.json()
      setLeaves(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch leaves")
    } finally {
      setIsLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "approved":
        return "bg-green-100 text-green-800"
      case "rejected":
        return "bg-red-100 text-red-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">My Leave Requests</h1>
            <p className="text-lg text-gray-600 mt-2">View and manage your leave requests</p>
          </div>
          <Link href="/leaves/new">
            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white py-6 px-8">
              + New Request
            </Button>
          </Link>
        </div>

        {error && (
          <Card className="mb-6 border-l-4 border-l-red-400">
            <CardContent className="pt-6">
              <p className="text-red-600">{error}</p>
            </CardContent>
          </Card>
        )}

        {isLoading ? (
          <Card>
            <CardContent className="pt-6">
              <p className="text-gray-600">Loading leaves...</p>
            </CardContent>
          </Card>
        ) : leaves.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <p className="text-gray-600 text-center py-8">
                No leave requests yet.{" "}
                <Link href="/leaves/new" className="text-indigo-600 hover:text-indigo-700 font-semibold">
                  Create one now
                </Link>
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {leaves.map((leave) => (
              <Card key={leave.id} className="border-0 shadow-md hover:shadow-lg transition">
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold text-gray-900">
                          {leave.leaveType.name}
                        </h3>
                        <Badge className={getStatusColor(leave.status)}>
                          {leave.status.charAt(0).toUpperCase() + leave.status.slice(1)}
                        </Badge>
                      </div>
                      <p className="text-gray-600 mb-3">
                        📅 {formatDate(leave.startDate)} to {formatDate(leave.endDate)}
                      </p>
                      {leave.reason && (
                        <p className="text-gray-700 text-sm mb-2">
                          <span className="font-semibold">Reason:</span> {leave.reason}
                        </p>
                      )}
                      <p className="text-gray-500 text-xs">
                        Requested on {formatDate(leave.createdAt)}
                      </p>
                    </div>
                    <div className="text-right">
                      <Button
                        variant="outline"
                        className="border-indigo-200 text-indigo-600 hover:bg-indigo-50"
                      >
                        View Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        <div className="mt-8">
          <Link href="/dashboard">
            <Button variant="outline" className="border-gray-300 text-gray-700">
              ← Back to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
