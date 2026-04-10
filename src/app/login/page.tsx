"use client";

import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const [formData, setFormData] = useState({
    regno: "",
    password: "",
  });

  const router = useRouter();
  
  async function handleSubmit (e: React.FormEvent)  {
    e.preventDefault();
    // You'll handle the authentication logic here later
    console.log("Logging in with:", formData);
    try {
        const response = await axios.post("/api/login",formData);
        console.log(response);
        router.push("/profile");
        

    } catch (error) {
        console.error(error);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg ring-1 ring-gray-200">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-extrabold text-gray-900">Welcome Back</h1>
          <p className="mt-2 text-sm text-gray-600">
            Please enter your student credentials to login
          </p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Registration Number */}
          <div>
            <label 
              htmlFor="regno" 
              className="block text-sm font-semibold text-gray-700"
            >
              Registration Number
            </label>
            <input
              id="regno"
              type="text"
              name="regno"
              required
              placeholder="e.g. 20241001"
              className="mt-1 w-full rounded-lg border text-black border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-all"
              value={formData.regno}
              onChange={(e) => setFormData({ ...formData, regno: e.target.value })}
            />
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between">
              <label 
                htmlFor="password" 
                className="block text-sm font-semibold text-gray-700"
              >
                Password
              </label>
              <Link href="/login/forgotPassword" className="text-xs text-blue-600 hover:underline">
                Forgot password?
              </Link>
            </div>
            <input
              id="password"
              type="password"
              name="password"
              required
              placeholder="••••••••"
              className="mt-1 w-full rounded-lg border text-black border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-all"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 py-2.5 font-bold text-white shadow-md transition-all hover:bg-blue-700 active:scale-[0.98]"
          >
            Sign In
          </button>
        </form>

        <footer className="mt-8 text-center text-sm text-gray-500">
          Don't have an account?{" "}
          <Link href="/signup" className="font-semibold text-blue-600 hover:underline">
            Register now
          </Link>
        </footer>
      </div>
    </div>
  );
}