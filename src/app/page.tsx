"use client";

import { useState } from "react";

const jobs = [
  { id: 1, customer: "Smith Residence", service: "AC not cooling", status: "Scheduled", time: "Today 2pm" },
  { id: 2, customer: "Johnson Garage", service: "Broken spring", status: "Lead", time: "Call back" },
  { id: 3, customer: "City Hall", service: "Water heater", status: "Completed", time: "Yesterday" },
];

export default function Dashboard() {
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All" ? jobs : jobs.filter(j => j.status === filter);

  return (
    <main className="max-w-5xl mx-auto p-6">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Trade Dispatch Lite</h1>
          <p className="text-gray-600">Jobs and leads for one-truck operators</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded">+ New Lead</button>
      </header>

      <div className="flex gap-2 mb-6">
        {["All", "Lead", "Scheduled", "Completed"].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded ${filter === f ? "bg-blue-600 text-white" : "bg-white border"}`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left p-4">Customer</th>
              <th className="text-left p-4">Service</th>
              <th className="text-left p-4">Status</th>
              <th className="text-left p-4">When</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(job => (
              <tr key={job.id} className="border-t">
                <td className="p-4 font-medium">{job.customer}</td>
                <td className="p-4">{job.service}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded text-sm ${
                    job.status === "Completed" ? "bg-green-100 text-green-800" :
                    job.status === "Scheduled" ? "bg-blue-100 text-blue-800" :
                    "bg-yellow-100 text-yellow-800"
                  }`}>{job.status}</span>
                </td>
                <td className="p-4 text-gray-600">{job.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-8 text-sm text-gray-500 text-center">
        Built for markets where there are more jobs than techs. No bloat.
      </p>
    </main>
  );
}