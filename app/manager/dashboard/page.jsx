"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Clock, CheckCircle, XCircle, TrendingUp, AlertTriangle, Download, Search, LogOut, Bell } from "lucide-react"
import { Input } from "@/components/ui/input"
import PendingExpenseCard from "@/components/manager/pending-expense-card"

export default function ManagerDashboard() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filterCategory, setFilterCategory] = useState("all")
  const [showNotifications, setShowNotifications] = useState(false)
  const router = useRouter()

  const handleLogout = () => {
    console.log("Logging out...")
    router.push("/login")
  }

  const stats = {
    pendingReview: 12,
    approvedToday: 8,
    rejectedToday: 2,
    totalAmount: 156400,
    flaggedByAI: 3,
  }

  const pendingExpenses = [
    {
      id: "EXP006",
      employeeId: "EMP001",
      employeeName: "Rajesh Kumar",
      date: "2026-01-05",
      category: "TRAVEL",
      amount: 3500,
      description: "Business travel to Delhi for client presentation",
      status: "PENDING",
      aiScore: 94,
      aiResult: "Real",
      aiNotes: "Receipt appears authentic. All details match expected format.",
      receiptUrl: "/travel-receipt.jpg",
    },
    {
      id: "EXP007",
      employeeId: "EMP002",
      employeeName: "Priya Sharma",
      date: "2026-01-05",
      category: "FOOD",
      amount: 1200,
      description: "Client dinner meeting",
      status: "PENDING",
      aiScore: 89,
      aiResult: "Real",
      aiNotes: "Receipt verified. Restaurant details confirmed.",
      receiptUrl: "/restaurant-receipt.png",
    },
    {
      id: "EXP008",
      employeeId: "EMP003",
      employeeName: "Amit Patel",
      date: "2026-01-04",
      category: "ACCOMMODATION",
      amount: 5600,
      description: "Hotel stay for conference",
      status: "PENDING",
      aiScore: 42,
      aiResult: "Suspicious",
      aiNotes:
        "Receipt shows signs of possible manipulation. Text appears blurred in key areas. Recommend manual review.",
      receiptUrl: "/hotel-receipt-suspicious.jpg",
    },
    {
      id: "EXP009",
      employeeId: "EMP004",
      employeeName: "Sneha Reddy",
      date: "2026-01-04",
      category: "SUPPLIES",
      amount: 2800,
      description: "Office supplies for team",
      status: "PENDING",
      aiScore: 91,
      aiResult: "Real",
      aiNotes: "Valid receipt from authorized vendor.",
      receiptUrl: "/office-supplies-receipt.jpg",
    },
  ]

  const notifications = pendingExpenses.map((exp) => ({
    id: exp.id,
    employeeName: exp.employeeName,
    amount: exp.amount,
    category: exp.category,
    aiResult: exp.aiResult,
    date: exp.date,
  }))

  const filteredExpenses = pendingExpenses.filter((exp) => {
    const matchesSearch =
      exp.employeeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exp.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exp.id.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = filterCategory === "all" || exp.category === filterCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Manager Dashboard</h1>
              <p className="text-sm text-gray-500 mt-1">Review and approve expense reimbursements</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export Reports
              </Button>
              <div className="relative">
                <Button variant="outline" onClick={() => setShowNotifications(!showNotifications)}>
                  <Bell className="w-4 h-4" />
                  {notifications.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-yellow-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {notifications.length}
                    </span>
                  )}
                </Button>
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                    <div className="p-3 border-b border-gray-200">
                      <h3 className="font-semibold text-sm">Pending Tasks</h3>
                      <p className="text-xs text-gray-500">{notifications.length} expenses awaiting review</p>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <div className="p-4 text-center text-gray-500 text-sm">No pending tasks</div>
                      ) : (
                        notifications.map((notif) => (
                          <div key={notif.id} className="p-3 border-b border-gray-100 hover:bg-gray-50">
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex-1">
                                <p className="text-sm font-medium text-gray-900">{notif.employeeName}</p>
                                <p className="text-xs text-gray-600 mt-1">
                                  {notif.category} - ₹{notif.amount}
                                </p>
                                <div className="flex items-center gap-2 mt-1">
                                  <span
                                    className={`text-xs px-2 py-0.5 rounded ${
                                      notif.aiResult === "Real"
                                        ? "bg-green-100 text-green-700"
                                        : "bg-orange-100 text-orange-700"
                                    }`}
                                  >
                                    AI: {notif.aiResult}
                                  </span>
                                  <span className="text-xs text-gray-400">{notif.date}</span>
                                </div>
                              </div>
                              <Clock className="w-4 h-4 text-yellow-600 mt-1" />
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Review</CardTitle>
              <Clock className="w-4 h-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{stats.pendingReview}</div>
              <p className="text-xs text-muted-foreground mt-1">Awaiting your action</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Approved Today</CardTitle>
              <CheckCircle className="w-4 h-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{stats.approvedToday}</div>
              <p className="text-xs text-muted-foreground mt-1">Processed today</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Rejected Today</CardTitle>
              <XCircle className="w-4 h-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{stats.rejectedToday}</div>
              <p className="text-xs text-muted-foreground mt-1">Declined claims</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">AI Flagged</CardTitle>
              <AlertTriangle className="w-4 h-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{stats.flaggedByAI}</div>
              <p className="text-xs text-muted-foreground mt-1">Needs attention</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Amount</CardTitle>
              <TrendingUp className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{(stats.totalAmount / 1000).toFixed(0)}K</div>
              <p className="text-xs text-muted-foreground mt-1">Pending review</p>
            </CardContent>
          </Card>
        </div>

        {/* Pending Expenses */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Pending Expenses</CardTitle>
                <CardDescription>Review and approve employee expense claims</CardDescription>
              </div>
            </div>

            {/* Search and Filter */}
            <div className="flex gap-3 mt-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search by employee, ID, or description..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="all">All Categories</option>
                <option value="TRAVEL">Travel</option>
                <option value="FOOD">Food</option>
                <option value="ACCOMMODATION">Accommodation</option>
                <option value="SUPPLIES">Supplies</option>
                <option value="OTHER">Other</option>
              </select>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredExpenses.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-500">No pending expenses found</p>
                </div>
              ) : (
                filteredExpenses.map((expense) => <PendingExpenseCard key={expense.id} expense={expense} />)
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
