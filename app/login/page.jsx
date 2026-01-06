"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loginType, setLoginType] = useState("employee")
  const router = useRouter()

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Login attempted with:", { email, password, loginType })

    if (loginType === "manager") {
      router.push("/manager/dashboard")
    } else {
      router.push("/employee/dashboard")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-md p-6">
        <h2 className="text-2xl font-semibold tracking-tight mb-2">Sign in</h2>
        <p className="text-sm text-gray-500 mb-6">Enter your credentials to access your account</p>

        <div className="flex gap-2 mb-6">
          <button
            type="button"
            onClick={() => setLoginType("employee")}
            className={`flex-1 py-2 px-4 rounded-md font-medium transition ${
              loginType === "employee" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Employee Login
          </button>
          <button
            type="button"
            onClick={() => setLoginType("manager")}
            className={`flex-1 py-2 px-4 rounded-md font-medium transition ${
              loginType === "manager" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Manager Login
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium mb-1">
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Submit button */}
          <button type="submit" className="w-full bg-black text-white py-2 rounded-md hover:bg-gray-800 transition">
            Sign in
          </button>

          {/* Register link */}
          <p className="text-center text-sm text-gray-500">
            New user?{" "}
            <span onClick={() => router.push("/register")} className="text-blue-600 underline cursor-pointer">
              Create an account
            </span>
          </p>
        </form>
      </div>
    </div>
  )
}
