"use client";

import { User } from "@/lib/types";
import { Card } from "@/components/ui/card";

interface EmployeeTableProps {
  employees: User[];
}

export default function EmployeeTable({ employees }: EmployeeTableProps) {
  if (employees.length === 0) {
    return (
      <Card className="p-6 text-center">
        <p className="text-gray-500">Aucun employé trouvé</p>
      </Card>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="text-left py-3 px-4 font-semibold text-gray-700">
              Nom
            </th>
            <th className="text-left py-3 px-4 font-semibold text-gray-700">
              Email
            </th>
            <th className="text-left py-3 px-4 font-semibold text-gray-700">
              Rôle
            </th>
            <th className="text-left py-3 px-4 font-semibold text-gray-700">
              Date d'ajout
            </th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id} className="border-b hover:bg-gray-50">
              <td className="py-3 px-4 text-sm font-medium">
                {employee.firstName} {employee.lastName}
              </td>
              <td className="py-3 px-4 text-sm text-gray-600">
                {employee.email}
              </td>
              <td className="py-3 px-4 text-sm">
                <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-medium">
                  {employee.role === "admin" ? "Administrateur" : "Employé"}
                </span>
              </td>
              <td className="py-3 px-4 text-sm text-gray-600">
                {new Date(employee.createdAt).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
