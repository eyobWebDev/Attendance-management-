function App() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      <header className="bg-white px-6 py-5 shadow-sm">
        <h1 className="text-2xl font-bold text-cyan-600">
          Attendance Management
        </h1>
      </header>

      <main className="mx-auto max-w-5xl p-6">
        <h2 className="mb-6 text-2xl font-semibold">
          Dashboard
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          <a
            href="/employee.html"
            className="rounded-xl bg-white p-6 shadow hover:shadow-lg"
          >
            <h3 className="text-xl font-bold text-cyan-700">
              Employee Management
            </h3>
            <p className="mt-2 text-gray-500">
              Add and view employees.
            </p>
            <p className="mt-4 font-semibold text-cyan-600">
              Open Employee →
            </p>
          </a>

          <a
            href="/leave.html"
            className="rounded-xl bg-white p-6 shadow hover:shadow-lg"
          >
            <h3 className="text-xl font-bold text-cyan-700">
              Leave Management
            </h3>
            <p className="mt-2 text-gray-500">
              Manage leave requests.
            </p>
            <p className="mt-4 font-semibold text-cyan-600">
              Open Leave →
            </p>
          </a>
        </div>
      </main>
    </div>
  );
}

export default App;