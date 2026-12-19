import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

function Employee() {
  const [employees, setEmployees] = useState([
    { id: "EMP001", name: "Ali Ahmad", department: "IT" },
    { id: "EMP002", name: "Sara Khan", department: "HR" }
  ]);

  function addEmployee(e) {
    e.preventDefault();

    const form = e.currentTarget;
    const employee = Object.fromEntries(new FormData(form));

    if (employees.some(emp => emp.id === employee.id)) {
      alert("Employee ID already exists.");
      return;
    }

    setEmployees(previous => [...previous, employee]);
    form.reset();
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
          className="font-semibold text-green-600">
          Employee
        </a>

        <a href="/leave.html"
          className="text-gray-600 hover:text-cyan-600">
          Leave Management
        </a>
      </nav>

      <main className="mx-auto max-w-6xl p-6">

        <h1 className="text-3xl font-bold">
          Employee Management
        </h1>

        <p className="mt-2 text-gray-500">
          Manage employee information.
        </p>

        {/* Employee count */}
        <div className="my-6 rounded-xl border bg-white p-6 shadow-sm">
          <p className="text-gray-500">Total Employees</p>
          <p className="text-4xl font-bold text-cyan-600">
            {employees.length}
          </p>
        </div>

        {/* Add employee */}
        <section className="mb-6 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-xl font-semibold">
            Add Employee
          </h2>

          <form onSubmit={addEmployee}>

            <div className="grid gap-4 sm:grid-cols-2">

              <label>
                Full Name
                <input
                  name="name"
                  placeholder="Enter full name"
                  className={inputStyle}
                  required
                />
              </label>

              <label>
                Employee ID
                <input
                  name="id"
                  placeholder="EMP003"
                  className={inputStyle}
                  required
                />
              </label>

              <label>
                Department
                <select
                  name="department"
                  className={inputStyle}
                  defaultValue=""
                  required
                >
                  <option value="">Select Department</option>
                  <option>IT</option>
                  <option>HR</option>
                  <option>Finance</option>
                  <option>Marketing</option>
                </select>
              </label>

            </div>

            <button
              type="submit"
              className="mt-5 rounded-lg bg-cyan-600 px-5 py-3 text-white hover:bg-cyan-700"
            >
              + Add Employee
            </button>

          </form>
        </section>

        {/* Employee list */}
        <section className="rounded-xl bg-white p-6 shadow-sm">

          <h2 className="mb-4 text-xl font-semibold">
            Employee List
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left">

              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3">ID</th>
                  <th className="p-3">Name</th>
                  <th className="p-3">Department</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>

              <tbody>
                {employees.map((emp, index) => (
                  <tr key={index} className="border-b">

                    <td className="p-3">{emp.id}</td>

                    <td className="p-3">{emp.name}</td>

                    <td className="p-3">
                      {emp.department}
                    </td>

                    <td className="p-3">
                      <span className="rounded-full bg-green-100 px-3 py-1 text-green-700">
                        Active
                      </span>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>

        </section>

      </main>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <Employee />
);