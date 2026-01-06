"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Eye, Edit, Trash2 } from "lucide-react"

export default function ExpenseList({ expenses }) {
  const getStatusBadge = (status) => {
    const styles = {
      PENDING: "bg-yellow-100 text-yellow-800 border-yellow-300",
      APPROVED: "bg-green-100 text-green-800 border-green-300",
      REJECTED: "bg-red-100 text-red-800 border-red-300",
    }
    return styles[status] || styles.PENDING
  }

  const getAIBadge = (result) => {
    const styles = {
      Real: "bg-green-100 text-green-700",
      Suspicious: "bg-orange-100 text-orange-700",
      "Possibly Fake": "bg-red-100 text-red-700",
    }
    return styles[result] || styles.Real
  }

  return (
    <div className="space-y-3">
      {expenses.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">No expenses found</p>
        </div>
      ) : (
        expenses.map((expense) => (
          <div key={expense.id} className="border rounded-lg p-4 hover:shadow-md transition">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-semibold text-gray-900">{expense.description}</h3>
                  <Badge className={getStatusBadge(expense.status)} variant="outline">
                    {expense.status}
                  </Badge>
                  <Badge className={getAIBadge(expense.aiResult)} variant="outline">
                    AI: {expense.aiResult}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm text-gray-600">
                  <div>
                    <span className="font-medium">ID:</span> {expense.id}
                  </div>
                  <div>
                    <span className="font-medium">Date:</span> {expense.date}
                  </div>
                  <div>
                    <span className="font-medium">Category:</span> {expense.category}
                  </div>
                  <div>
                    <span className="font-medium">Amount:</span> ₹{expense.amount.toLocaleString()}
                  </div>
                </div>

                <div className="mt-2 flex items-center gap-2">
                  <div className="text-sm">
                    <span className="font-medium text-gray-700">AI Score:</span>{" "}
                    <span className={expense.aiScore >= 70 ? "text-green-600" : "text-red-600"}>
                      {expense.aiScore}%
                    </span>
                  </div>
                </div>

                {expense.managerComment && (
                  <div className="mt-3 bg-gray-50 rounded p-2 text-sm">
                    <span className="font-medium text-gray-700">Manager Comment:</span> {expense.managerComment}
                  </div>
                )}
              </div>

              <div className="flex gap-2 ml-4">
                <Button variant="ghost" size="sm">
                  <Eye className="w-4 h-4" />
                </Button>
                {expense.status === "PENDING" && (
                  <>
                    <Button variant="ghost" size="sm">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  )
}
