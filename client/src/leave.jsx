import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

function Leave() {
  const [leaves, setLeaves] = useState([
    {
      name: "Ali Ahmad",
      type: "Sick Leave",
      status: "Pending"
    },
    {
      name: "Sara Khan",
      type: "Annual Leave",
      status: "Approved"
    }
  ]);

  function submitLeave(e) {
    e.preventDefault();

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    if (data.end < data.start) {
      alert("End date must be on or after start date.");
      return;
    }

    setLeaves(previous => [
      ...previous,
      { ...data, status: "Pending" }
    ]);

    form.reset();
  }

  function updateStatus(index, status) {
    setLeaves(previous =>
      previous.map((leave, i) =>
        i === index ? { ...leave, status } : leave
      )
    );
  }

  const inputStyle =
    "w-full rounded-lg border border-gray-300 p-3";

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Navigation */}
      <nav className="flex items-center gap-6 bg-white p-5 shadow-sm">

        <h2 className="text-2xl font-bold text-cyan-600">
          AttendFlow
        </h2>

        <a href="/employee.html"
          className="text-gray-600 hover:text-cyan-600">
          Employee
        </a>

        <a href="/leave.html"
          className="font-semibold text-green-600">
          Leave Management
        </a>

      </nav>

      <main className="mx-auto max-w-6xl p-6">

        <h1 className="text-3xl font-bold">
          Leave Management
        </h1>

        <p className="mt-2 text-gray-500">
          Manage employee leave requests.
        </p>

        {/* Status cards */}
        <div className="my-6 grid gap-4 sm:grid-cols-3">

          {["Pending", "Approved", "Rejected"].map(status => (

            <div
              key={status}
              className="rounded-xl border bg-white p-5 shadow-sm"
            >

              <p className="text-gray-500">
                {status}
              </p>

              <p className="text-3xl font-bold text-cyan-600">
                {leaves.filter(l => l.status === status).length}
              </p>

            </div>

          ))}

        </div>

        {/* Leave application */}
        <section className="mb-6 rounded-xl bg-white p-6 shadow-sm">

          <h2 className="mb-4 text-xl font-semibold">
            Leave Application
          </h2>

          <form onSubmit={submitLeave}>

            <div className="grid gap-4 sm:grid-cols-2">

              <label>
                Employee Name
                <input
                  name="name"
                  placeholder="Enter employee name"
                  className={inputStyle}
                  required
                />
              </label>

              <label>
                Leave Type
                <select
                  name="type"
                  className={inputStyle}
                  defaultValue=""
                  required
                >
                  <option value="">Select Leave Type</option>
                  <option>Sick Leave</option>
                  <option>Annual Leave</option>
                  <option>Personal Leave</option>
                  <option>Unpaid Leave</option>
                </select>
              </label>

              <label>
                Start Date
                <input
                  type="date"
                  name="start"
                  className={inputStyle}
                  required
                />
              </label>

              <label>
                End Date
                <input
                  type="date"
                  name="end"
                  className={inputStyle}
                  required
                />
              </label>

            </div>

            <label className="mt-4 block">
              Reason
              <textarea
                name="reason"
                placeholder="Enter leave reason"
                className={inputStyle}
                required
              />
            </label>

            <button
              type="submit"
              className="mt-5 rounded-lg bg-cyan-600 px-5 py-3 text-white hover:bg-cyan-700"
            >
              Submit Leave
            </button>

          </form>

        </section>

        {/* Leave requests */}
        <section className="rounded-xl bg-white p-6 shadow-sm">

          <h2 className="mb-4 text-xl font-semibold">
            Leave Requests
          </h2>

          {leaves.map((leave, index) => (

            <div
              key={index}
              className="mb-3 rounded-lg border p-4"
            >

              <p className="font-bold">
                {leave.name}
              </p>

              <p className="text-gray-600">
                {leave.type}
              </p>

              <span className={`my-2 inline-block rounded-full px-3 py-1 text-sm ${
                leave.status === "Pending"
                  ? "bg-yellow-100 text-yellow-700"
                  : leave.status === "Approved"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}>
                {leave.status}
              </span>

              {leave.status === "Pending" && (

                <div className="mt-2 flex gap-3">

                  <button
                    onClick={() => updateStatus(index, "Approved")}
                    className="rounded bg-green-600 px-4 py-2 text-white"
                  >
                    Approve
                  </button>

                  <button
                    onClick={() => updateStatus(index, "Rejected")}
                    className="rounded bg-red-600 px-4 py-2 text-white"
                  >
                    Reject
                  </button>

                </div>

              )}

            </div>

          ))}

        </section>

      </main>

    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <Leave />
);