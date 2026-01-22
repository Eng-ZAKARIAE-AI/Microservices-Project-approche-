"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X, LogOut, User } from "lucide-react";

interface NavbarProps {
  userName?: string;
  userRole?: string;
  onLogout?: () => void;
}

export default function Navbar({ userName, userRole, onLogout }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-blue-600">
          Gestion des Congés
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-4">
          {userName && (
            <div className="flex items-center gap-2">
              <User size={20} className="text-gray-600" />
              <span className="text-sm text-gray-700">{userName}</span>
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                {userRole === "admin" ? "Administrateur" : "Employé"}
              </span>
            </div>
          )}
          {onLogout && (
            <Button variant="outline" size="sm" onClick={onLogout} className="flex gap-2">
              <LogOut size={16} />
              Déconnexion
            </Button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-50 border-t p-4">
          {userName && (
            <div className="mb-4 pb-4 border-b">
              <p className="text-sm font-semibold text-gray-700">{userName}</p>
              <p className="text-xs text-gray-600">
                {userRole === "admin" ? "Administrateur" : "Employé"}
              </p>
            </div>
          )}
          {onLogout && (
            <Button
              variant="outline"
              className="w-full justify-start gap-2"
              onClick={() => {
                onLogout();
                setIsOpen(false);
              }}
            >
              <LogOut size={16} />
              Déconnexion
            </Button>
          )}
        </div>
      )}
    </nav>
  );
}
