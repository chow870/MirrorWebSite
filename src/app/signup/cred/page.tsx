"use client";

import { useState } from "react";

// Types matching your Prisma Schema
enum Course { BTECH = "BTECH", MCA = "MCA", OTHERS = "OTHERS" }
enum Branch { CSE = "CSE", ECE = "ECE", EE = "EE", OTHERS = "OTHERS" }

export default function SignupCredPage() {
  const [cred, setCred] = useState({
    regno: "",
    name: "",
    age: 18,
    branch: "CSE",
    year: 1,
    course: "BTECH",
    cpi: 0.0,
  });

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitting Data:", cred);

    alert("Check console for submitted data!");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-900 p-4">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg ring-1 ring-gray-200">
        <h1 className="mb-6 text-center text-2xl font-bold text-gray-800">
          Student Signup Form
        </h1>

        <form onSubmit={handleSignup} className="space-y-4">
          {/* Registration Number */}
          <div>
            <label className="block text-sm font-medium text-black">Reg No</label>
            <input
              type="text"
              required
              className="mt-1 w-full rounded-md border text-black border-gray-300 p-2 focus:border-blue-500 focus:outline-none"
              placeholder="e.g. 20241001"
              value={cred.regno}
              onChange={(e) => setCred({ ...cred, regno: e.target.value })}
            />
          </div>

          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Full Name</label>
            <input
              type="text"
              required
              className="mt-1 w-full rounded-md border border-gray-300 p-2 focus:border-blue-500 focus:outline-none"
              value={cred.name}
              onChange={(e) => setCred({ ...cred, name: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Age */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Age</label>
              <input
                type="number"
                className="mt-1 w-full rounded-md border border-gray-300 p-2 focus:border-blue-500 focus:outline-none"
                value={cred.age}
                onChange={(e) => setCred({ ...cred, age: parseInt(e.target.value) })}
              />
            </div>
            {/* Year */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Year</label>
              <input
                type="number"
                className="mt-1 w-full rounded-md border border-gray-300 p-2 focus:border-blue-500 focus:outline-none"
                value={cred.year}
                onChange={(e) => setCred({ ...cred, year: parseInt(e.target.value) })}
              />
            </div>
          </div>

          {/* Course Select */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Course</label>
            <select
              className="mt-1 w-full rounded-md border border-gray-300 p-2 focus:border-blue-500 focus:outline-none bg-white"
              value={cred.course}
              onChange={(e) => setCred({ ...cred, course: e.target.value })}
            >
              <option value="BTECH">BTECH</option>
              <option value="MCA">MCA</option>
              <option value="OTHERS">OTHERS</option>
            </select>
          </div>

          {/* Branch Select */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Branch</label>
            <select
              className="mt-1 w-full rounded-md border border-gray-300 p-2 focus:border-blue-500 focus:outline-none bg-white"
              value={cred.branch}
              onChange={(e) => setCred({ ...cred, branch: e.target.value })}
            >
              <option value="CSE">CSE</option>
              <option value="ECE">ECE</option>
              <option value="EE">EE</option>
              <option value="OTHERS">OTHERS</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full rounded-md bg-blue-600 py-2 font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Update
          </button>
        </form>
      </div>
    </div>
  );
}