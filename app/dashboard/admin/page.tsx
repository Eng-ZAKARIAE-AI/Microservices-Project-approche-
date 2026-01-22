"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import LoadingSpinner from "@/components/LoadingSpinner";
import { Card } from "@/components/ui/card";
import { User, Leave } from "@/lib/types";
import LeaveTable from "@/components/tables/LeaveTable";
import EmployeeTable from "@/components/tables/EmployeeTable";
import api from "@/lib/api";

export default function AdminDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [leaves, setLeaves] = useState<Leave[]>([]);
  const [employees, setEmployees] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      const storedToken = localStorage.getItem("authToken");
      const storedUser = localStorage.getItem("user");

      if (!storedToken || !storedUser) {
        router.push("/auth/login");
        return;
      }

      const parsedUser = JSON.parse(storedUser);
      if (parsedUser.role !== "admin") {
        router.push("/dashboard/employee");
        return;
      }

      setToken(storedToken);
      setUser(parsedUser);

      try {
        const [leavesData, employeesData] = await Promise.all([
          api.get<Leave[]>("/api/leaves", storedToken),
          api.get<User[]>("/api/users", storedToken),
        ]);

        setLeaves(leavesData || []);
        setEmployees(employeesData || []);
      } catch (err) {
        console.error("Failed to load data:", err);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    router.push("/auth/login");
  };

  const handleApprove = async (leaveId: string) => {
    try {
      await api.put(
        `/api/leaves/${leaveId}/approve`,
        { status: "approved" },
        token || ""
      );
      setLeaves(leaves.map((l) => (l.id === leaveId ? { ...l, status: "approved" } : l)));
    } catch (err) {
      console.error("Failed to approve leave:", err);
    }
  };

  const handleReject = async (leaveId: string) => {
    try {
      await api.put(
        `/api/leaves/${leaveId}/reject`,
        { status: "rejected" },
        token || ""
      );
      setLeaves(leaves.map((l) => (l.id === leaveId ? { ...l, status: "rejected" } : l)));
    } catch (err) {
      console.error("Failed to reject leave:", err);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  const stats = {
    totalRequests: leaves.length,
    pendingRequests: leaves.filter((l) => l.status === "pending").length,
    approvedRequests: leaves.filter((l) => l.status === "approved").length,
    totalEmployees: employees.length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar
        userName={user?.firstName}
        userRole="admin"
        onLogout={handleLogout}
      />

      <div className="flex">
        <Sidebar userRole="admin" onLogout={handleLogout} />

        <main className="flex-1 md:ml-64 p-4 md:p-8">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-gray-900">
                Tableau de bord Admin
              </h1>
              <p className="text-gray-600 mt-2">
                Bienvenue, {user?.firstName} {user?.lastName}
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <Card className="p-6">
                <p className="text-gray-600 text-sm font-medium">
                  Total demandes
                </p>
                <p className="text-3xl font-bold text-blue-600 mt-2">
                  {stats.totalRequests}
                </p>
              </Card>

              <Card className="p-6">
                <p className="text-gray-600 text-sm font-medium">
                  En attente
                </p>
                <p className="text-3xl font-bold text-yellow-600 mt-2">
                  {stats.pendingRequests}
                </p>
              </Card>

              <Card className="p-6">
                <p className="text-gray-600 text-sm font-medium">
                  Approuvées
                </p>
                <p className="text-3xl font-bold text-green-600 mt-2">
                  {stats.approvedRequests}
                </p>
              </Card>

              <Card className="p-6">
                <p className="text-gray-600 text-sm font-medium">
                  Employés
                </p>
                <p className="text-3xl font-bold text-purple-600 mt-2">
                  {stats.totalEmployees}
                </p>
              </Card>
            </div>

            {/* Demandes de congé */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Demandes de congé
              </h2>
              <Card className="p-6">
                <LeaveTable
                  leaves={leaves}
                  onApprove={handleApprove}
                  onReject={handleReject}
                  showActions={true}
                />
              </Card>
            </div>

            {/* Employés */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Employés
              </h2>
              <Card className="p-6">
                <EmployeeTable employees={employees} />
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
