"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import LoadingSpinner from "@/components/LoadingSpinner";
import { Card } from "@/components/ui/card";
import { User, Leave } from "@/lib/types";
import LeaveRequestForm from "@/components/forms/LeaveRequestForm";
import LeaveTable from "@/components/tables/LeaveTable";
import api from "@/lib/api";

export default function EmployeeDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [leaves, setLeaves] = useState<Leave[]>([]);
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
      if (parsedUser.role !== "employee") {
        router.push("/dashboard/admin");
        return;
      }

      setToken(storedToken);
      setUser(parsedUser);

      try {
        const leavesData = await api.get<Leave[]>(
          `/api/leaves/user/${parsedUser.id}`,
          storedToken
        );
        setLeaves(leavesData || []);
      } catch (err) {
        console.error("Failed to load leaves:", err);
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

  const handleLeaveCreated = async () => {
    if (token && user) {
      try {
        const leavesData = await api.get<Leave[]>(
          `/api/leaves/user/${user.id}`,
          token
        );
        setLeaves(leavesData || []);
      } catch (err) {
        console.error("Failed to reload leaves:", err);
      }
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  const stats = {
    remainingDays: 30 - leaves
      .filter((l) => l.status === "approved")
      .reduce((sum, l) => sum + l.days, 0),
    usedDays: leaves
      .filter((l) => l.status === "approved")
      .reduce((sum, l) => sum + l.days, 0),
    pendingRequests: leaves.filter((l) => l.status === "pending").length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar
        userName={user?.firstName}
        userRole="employee"
        onLogout={handleLogout}
      />

      <div className="flex">
        <Sidebar userRole="employee" onLogout={handleLogout} />

        <main className="flex-1 md:ml-64 p-4 md:p-8">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-gray-900">
                Tableau de bord
              </h1>
              <p className="text-gray-600 mt-2">
                Bienvenue, {user?.firstName} {user?.lastName}
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <Card className="p-6">
                <p className="text-gray-600 text-sm font-medium">
                  Jours restants
                </p>
                <p className="text-3xl font-bold text-blue-600 mt-2">
                  {stats.remainingDays}
                </p>
              </Card>

              <Card className="p-6">
                <p className="text-gray-600 text-sm font-medium">
                  Jours utilisés
                </p>
                <p className="text-3xl font-bold text-green-600 mt-2">
                  {stats.usedDays}
                </p>
              </Card>

              <Card className="p-6">
                <p className="text-gray-600 text-sm font-medium">
                  Demandes en attente
                </p>
                <p className="text-3xl font-bold text-yellow-600 mt-2">
                  {stats.pendingRequests}
                </p>
              </Card>
            </div>

            {/* Formulaire de demande */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Nouvelle demande de congé
              </h2>
              <LeaveRequestForm token={token || ""} onSuccess={handleLeaveCreated} />
            </div>

            {/* Historique */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Historique de mes demandes
              </h2>
              <Card className="p-6">
                <LeaveTable leaves={leaves} />
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
