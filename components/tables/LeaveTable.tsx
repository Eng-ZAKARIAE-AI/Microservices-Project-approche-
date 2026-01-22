"use client";

import { Leave } from "@/lib/types";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface LeaveTableProps {
  leaves: Leave[];
  onApprove?: (id: string) => void;
  onReject?: (id: string) => void;
  showActions?: boolean;
}

export default function LeaveTable({
  leaves,
  onApprove,
  onReject,
  showActions = false,
}: LeaveTableProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-yellow-100 text-yellow-800";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "approved":
        return "Approuvée";
      case "rejected":
        return "Refusée";
      default:
        return "En attente";
    }
  };

  if (leaves.length === 0) {
    return (
      <Card className="p-6 text-center">
        <p className="text-gray-500">Aucune demande de congé trouvée</p>
      </Card>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="text-left py-3 px-4 font-semibold text-gray-700">
              Période
            </th>
            <th className="text-left py-3 px-4 font-semibold text-gray-700">
              Jours
            </th>
            <th className="text-left py-3 px-4 font-semibold text-gray-700">
              Raison
            </th>
            <th className="text-left py-3 px-4 font-semibold text-gray-700">
              Statut
            </th>
            {showActions && (
              <th className="text-left py-3 px-4 font-semibold text-gray-700">
                Actions
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {leaves.map((leave) => (
            <tr key={leave.id} className="border-b hover:bg-gray-50">
              <td className="py-3 px-4 text-sm">
                {new Date(leave.startDate).toLocaleDateString()} -{" "}
                {new Date(leave.endDate).toLocaleDateString()}
              </td>
              <td className="py-3 px-4 text-sm font-medium">{leave.days} jours</td>
              <td className="py-3 px-4 text-sm text-gray-600">
                {leave.reason || "-"}
              </td>
              <td className="py-3 px-4">
                <Badge className={getStatusColor(leave.status)}>
                  {getStatusLabel(leave.status)}
                </Badge>
              </td>
              {showActions && leave.status === "pending" && (
                <td className="py-3 px-4 space-x-2">
                  <button
                    onClick={() => onApprove?.(leave.id)}
                    className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700"
                  >
                    Approuver
                  </button>
                  <button
                    onClick={() => onReject?.(leave.id)}
                    className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700"
                  >
                    Refuser
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
