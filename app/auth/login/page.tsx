"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import LoginForm from "@/components/forms/LoginForm";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if already logged in
    const token = localStorage.getItem("authToken");
    if (token) {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      const redirectUrl =
        user.role === "admin" ? "/dashboard/admin" : "/dashboard/employee";
      router.push(redirectUrl);
    } else {
      setLoading(false);
    }
  }, [router]);

  const handleLoginSuccess = (data: any) => {
    const redirectUrl =
      data.user.role === "admin" ? "/dashboard/admin" : "/dashboard/employee";
    router.push(redirectUrl);
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4">
      <div className="w-full max-w-md">
        <LoginForm onSuccess={handleLoginSuccess} />
      </div>
    </div>
  );
}
