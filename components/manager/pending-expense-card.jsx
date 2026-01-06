"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle, XCircle, Eye, AlertTriangle, User, Calendar, Tag, DollarSign } from "lucide-react"

export default function PendingExpenseCard({ expense }) {
  const [showDetails, setShowDetails] = useState(false)
  const [comment, setComment] = useState("")
  const [processing, setProcessing] = useState(false)

  const getAIBadge = (result, score) => {
    if (result === "Suspicious" || score < 70) {
      return {
        text: `AI: ${result} (${score}%)`,
        className: "bg-orange-100 text-orange-700 border-orange-300",
      }
    }
    return {
      text: `AI: ${result} (${score}%)`,
      className: "bg-green-100 text-green-700 border-green-300",
    }
  }

  const handleApprove = async () => {
    setProcessing(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    console.log("Approved:", expense.id, comment)
    setProcessing(false)
  }

  const handleReject = async () => {
    setProcessing(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    console.log("Rejected:", expense.id, comment)
    setProcessing(false)
  }

  const aiBadge = getAIBadge(expense.aiResult, expense.aiScore)

  return (
    <div className="border rounded-lg overflow-hidden">
      {/* Main Card */}
      <div className="p-4 bg-white">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="font-semibold text-lg">{expense.description}</h3>
              <Badge className={aiBadge.className} variant="outline">
                {aiBadge.text}
              </Badge>
              {expense.aiScore < 70 && (
                <Badge className="bg-red-100 text-red-700 border-red-300" variant="outline">
                  <AlertTriangle className="w-3 h-3 mr-1" />
                  Flagged
                </Badge>
              )}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <User className="w-4 h-4" />
                <span>{expense.employeeName}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>{expense.date}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Tag className="w-4 h-4" />
                <span>{expense.category}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <DollarSign className="w-4 h-4" />
                <span className="font-semibold text-gray-900">₹{expense.amount.toLocaleString()}</span>
              </div>
              <div className="text-gray-500 text-xs">ID: {expense.id}</div>
            </div>
          </div>

          <Button variant="ghost" size="sm" onClick={() => setShowDetails(!showDetails)}>
            <Eye className="w-4 h-4" />
          </Button>
        </div>

        {/* AI Analysis Summary */}
        <div
          className={`mt-3 p-3 rounded-lg ${
            expense.aiScore < 70 ? "bg-orange-50 border border-orange-200" : "bg-blue-50 border border-blue-200"
          }`}
        >
          <p className="text-sm font-medium mb-1">{expense.aiScore < 70 ? "⚠️ AI Alert" : "✓ AI Analysis"}</p>
          <p className="text-sm text-gray-700">{expense.aiNotes}</p>
        </div>
      </div>

      {/* Expanded Details */}
      {showDetails && (
        <div className="border-t bg-gray-50 p-4 space-y-4">
          {/* Receipt Preview */}
          <div>
            <h4 className="text-sm font-medium mb-2">Receipt Preview</h4>
            <div className="border rounded-lg overflow-hidden bg-white">
              <img
                src={expense.receiptUrl || "/placeholder.svg"}
                alt="Receipt"
                className="w-full max-h-64 object-contain"
              />
            </div>
          </div>

          {/* Comment Section */}
          <div>
            <h4 className="text-sm font-medium mb-2">Add Comment (Optional)</h4>
            <Textarea
              placeholder="Add your comments or reason for decision..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={2}
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button
              onClick={handleReject}
              variant="outline"
              className="flex-1 border-red-300 text-red-700 hover:bg-red-50 bg-transparent"
              disabled={processing}
            >
              <XCircle className="w-4 h-4 mr-2" />
              Reject
            </Button>
            <Button onClick={handleApprove} className="flex-1 bg-green-600 hover:bg-green-700" disabled={processing}>
              <CheckCircle className="w-4 h-4 mr-2" />
              Approve
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
