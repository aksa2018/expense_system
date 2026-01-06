"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Receipt, Clock, CheckCircle, XCircle, Filter, Download, LogOut, Bell } from "lucide-react"
import SubmitExpenseModal from "@/components/employee/submit-expense-modal"
import ExpenseList from "@/components/employee/expense-list"

export default function EmployeeDashboard() {
  const [showSubmitModal, setShowSubmitModal] = useState(false)
  const [filterStatus, setFilterStatus] = useState("all")
  const [showNotifications, setShowNotifications] = useState(false)
  const router = useRouter()

  const handleLogout = () => {
    console.log("Logging out...")
    router.push("/login")
  }

  const stats = {
    totalExpenses: 24,
    pending: 5,
    approved: 16,
    rejected: 3,
    totalAmount: 45600,
    approvedAmount: 38900,
  }

  const recentExpenses = [
    {
      id: "EXP001",
      date: "2026-01-04",
      category: "TRAVEL",
      amount: 2500,
      description: "Client meeting travel - Mumbai",
      status: "PENDING",
      aiScore: 92,
      aiResult: "Real",
    },
    {
      id: "EXP002",
      date: "2026-01-03",
      category: "FOOD",
      amount: 850,
      description: "Team lunch with clients",
      status: "APPROVED",
      aiScore: 88,
      aiResult: "Real",
      managerComment: "Approved for client meeting",
    },
    {
      id: "EXP003",
      date: "2026-01-02",
      category: "ACCOMMODATION",
      amount: 4200,
      description: "Hotel stay - Business trip",
      status: "PENDING",
      aiScore: 95,
      aiResult: "Real",
    },
    {
      id: "EXP004",
      date: "2025-12-28",
      category: "TRAVEL",
      amount: 1800,
      description: "Local taxi expenses",
      status: "REJECTED",
      aiScore: 45,
      aiResult: "Suspicious",
      managerComment: "Receipt appears tampered, please resubmit",
    },
    {
      id: "EXP005",
      date: "2025-12-27",
      category: "SUPPLIES",
      amount: 3200,
      description: "Office supplies for project",
      status: "APPROVED",
      aiScore: 90,
      aiResult: "Real",
    },
  ]

  const notifications = recentExpenses
    .filter((exp) => exp.status === "APPROVED" || exp.status === "REJECTED")
    .slice(0, 5)
    .map((exp) => ({
      id: exp.id,
      type: exp.status,
      message:
        exp.status === "APPROVED"
          ? `Your expense ${exp.id} (₹${exp.amount}) has been approved`
          : `Your expense ${exp.id} (₹${exp.amount}) has been rejected`,
      comment: exp.managerComment,
      timestamp: exp.date,
    }))

  const filteredExpenses =
    filterStatus === "all" ? recentExpenses : recentExpenses.filter((exp) => exp.status.toLowerCase() === filterStatus)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Employee Dashboard</h1>
              <p className="text-sm text-gray-500 mt-1">Manage your expense reimbursements</p>
            </div>
            <div className="flex gap-2">
              <Button onClick={() => setShowSubmitModal(true)}>
                <Plus className="w-4 h-4 mr-2" />
                New Expense
              </Button>
              <div className="relative">
                <Button variant="outline" onClick={() => setShowNotifications(!showNotifications)}>
                  <Bell className="w-4 h-4" />
                  {notifications.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {notifications.length}
                    </span>
                  )}
                </Button>
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                    <div className="p-3 border-b border-gray-200">
                      <h3 className="font-semibold text-sm">Notifications</h3>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <div className="p-4 text-center text-gray-500 text-sm">No new notifications</div>
                      ) : (
                        notifications.map((notif) => (
                          <div
                            key={notif.id}
                            className={`p-3 border-b border-gray-100 hover:bg-gray-50 ${
                              notif.type === "APPROVED" ? "bg-green-50" : "bg-red-50"
                            }`}
                          >
                            <div className="flex items-start gap-2">
                              {notif.type === "APPROVED" ? (
                                <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                              ) : (
                                <XCircle className="w-4 h-4 text-red-600 mt-0.5" />
                              )}
                              <div className="flex-1">
                                <p className="text-sm font-medium text-gray-900">{notif.message}</p>
                                {notif.comment && (
                                  <p className="text-xs text-gray-600 mt-1">Comment: {notif.comment}</p>
                                )}
                                <p className="text-xs text-gray-400 mt-1">{notif.timestamp}</p>
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>
              <Button onClick={handleLogout} className="bg-red-600 hover:bg-red-700 text-white">
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Expenses</CardTitle>
              <Receipt className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalExpenses}</div>
              <p className="text-xs text-muted-foreground mt-1">₹{stats.totalAmount.toLocaleString()}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
              <Clock className="w-4 h-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
              <p className="text-xs text-muted-foreground mt-1">Awaiting approval</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Approved</CardTitle>
              <CheckCircle className="w-4 h-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{stats.approved}</div>
              <p className="text-xs text-muted-foreground mt-1">₹{stats.approvedAmount.toLocaleString()} total</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Rejected</CardTitle>
              <XCircle className="w-4 h-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{stats.rejected}</div>
              <p className="text-xs text-muted-foreground mt-1">Needs resubmission</p>
            </CardContent>
          </Card>
        </div>

        {/* Expenses List */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>My Expenses</CardTitle>
                <CardDescription>Track and manage your expense submissions</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>

            {/* Status Filter Pills */}
            <div className="flex gap-2 mt-4">
              <Button
                variant={filterStatus === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("all")}
              >
                All
              </Button>
              <Button
                variant={filterStatus === "pending" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("pending")}
              >
                Pending
              </Button>
              <Button
                variant={filterStatus === "approved" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("approved")}
              >
                Approved
              </Button>
              <Button
                variant={filterStatus === "rejected" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("rejected")}
              >
                Rejected
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <ExpenseList expenses={filteredExpenses} />
          </CardContent>
        </Card>
      </main>

      {/* Submit Expense Modal */}
      {showSubmitModal && <SubmitExpenseModal onClose={() => setShowSubmitModal(false)} />}
    </div>
  )
}
