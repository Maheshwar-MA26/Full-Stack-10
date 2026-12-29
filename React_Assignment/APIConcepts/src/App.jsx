const students = [
  {
    id: 1,
    name: "Rahul Sharma",
    age: 20,
    course: "Computer Science",
    isActive: true,
  },
  {
    id: 2,
    name: "Priya Verma",
    age: 21,
    course: "Information Technology",
    isActive: true,
  },
  {
    id: 3,
    name: "Amit Kumar",
    age: 22,
    course: "Mechanical Engineering",
    isActive: false,
  },
  {
    id: 4,
    name: "Sneha Singh",
    age: 19,
    course: "Electronics",
    isActive: true,
  },
  {
    id: 5,
    name: "Vikas Patel",
    age: 23,
    course: "Civil Engineering",
    isActive: false,
  },
];

const methods = [
  {
    method: "GET",
    description: "Retrieve student information.",
    example: "GET /api/students",
  },
  {
    method: "POST",
    description: "Create a new student.",
    example: "POST /api/students",
  },
  {
    method: "PUT",
    description: "Update all student information.",
    example: "PUT /api/students/1",
  },
  {
    method: "PATCH",
    description: "Update specific student information.",
    example: "PATCH /api/students/2",
  },
  {
    method: "DELETE",
    description: "Delete a student record.",
    example: "DELETE /api/students/5",
  },
];

const statusCodes = [
  {
    code: 200,
    title: "OK",
    description: "Request completed successfully.",
  },
  {
    code: 201,
    title: "Created",
    description: "New student created successfully.",
  },
  {
    code: 400,
    title: "Bad Request",
    description: "Invalid request information.",
  },
  {
    code: 401,
    title: "Unauthorized",
    description: "Authentication is required.",
  },
  {
    code: 404,
    title: "Not Found",
    description: "Requested resource does not exist.",
  },
  {
    code: 500,
    title: "Server Error",
    description: "Server error occurred.",
  },
];

function App() {
  const activeStudents = students.filter((student) => student.isActive).length;

  return (
    <div className="min-h-screen bg-sky-950 text-white">
      {/* Header */}
      <div className="bg-sky-900 p-6">
        <h1 className="text-2xl font-bold">
          RST <span className="text-cyan-400">API Explorer</span>
        </h1>
        <p className="text-sm text-sky-300">Understanding API Fundamentals</p>
      </div>

      <div className="mx-auto max-w-7xl p-6">
        {/* Introduction */}
        <div className="mb-12">
          <p className="mb-3 text-cyan-400">API Learning Dashboard</p>

          <h2 className="mb-4 text-4xl font-bold">
            API Request &
            <br />
            <span className="text-cyan-400">Response Explorer</span>
          </h2>

          <p className="max-w-2xl text-sky-300">
            Learn about JSON data, student records, HTTP methods, status codes,
            and API communication.
          </p>
        </div>

        {/* Dashboard Overview */}
        <div className="mb-12">
          <h2 className="mb-5 text-2xl font-bold">1. Dashboard Overview</h2>

          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-xl bg-sky-900 p-6">
              <p className="text-sky-300">Total Students</p>
              <h3 className="my-3 text-4xl font-bold text-cyan-400">
                {students.length}
              </h3>
              <p className="text-sm text-sky-400">Total student records</p>
            </div>

            <div className="rounded-xl bg-sky-900 p-6">
              <p className="text-sky-300">Active Students</p>
              <h3 className="my-3 text-4xl font-bold text-cyan-400">
                {activeStudents}
              </h3>
              <p className="text-sm text-sky-400">Currently active students</p>
            </div>

            <div className="rounded-xl bg-sky-900 p-6">
              <p className="text-sky-300">Inactive Students</p>
              <h3 className="my-3 text-4xl font-bold text-cyan-400">
                {students.length - activeStudents}
              </h3>
              <p className="text-sm text-sky-400">
                Currently inactive students
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-xl bg-sky-900 p-6">
            <h3 className="mb-3 text-xl font-bold">Welcome to API Explorer</h3>
            <p className="leading-7 text-sky-300">
              This project explains JSON data, student records, HTTP methods,
              HTTP status codes, API requests, and API responses. No actual API
              calls are performed.
            </p>
          </div>
        </div>

        {/* Student Records */}
        <div className="mb-12">
          <h2 className="mb-3 text-2xl font-bold">2. Student Records</h2>

          <p className="mb-5 text-sky-300">
            All student information is displayed below.
          </p>

          <div className="overflow-x-auto rounded-xl bg-sky-900">
            <table className="w-full min-w-[600px] text-left">
              <thead className="bg-sky-800 text-cyan-300">
                <tr>
                  <th className="p-4">ID</th>
                  <th className="p-4">Name</th>
                  <th className="p-4">Age</th>
                  <th className="p-4">Course</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>

              <tbody>
                {students.map((student) => (
                  <tr key={student.id} className="border-t border-sky-800">
                    <td className="p-4">{student.id}</td>
                    <td className="p-4">{student.name}</td>
                    <td className="p-4">{student.age}</td>
                    <td className="p-4">{student.course}</td>
                    <td className="p-4">
                      {student.isActive ? "Active" : "Inactive"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* HTTP Methods */}
        <div className="mb-12">
          <h2 className="mb-3 text-2xl font-bold">3. HTTP Methods</h2>

          <p className="mb-5 text-sky-300">
            Five common HTTP methods used in APIs.
          </p>

          <div className="grid gap-5 md:grid-cols-2">
            {methods.map((item) => (
              <div key={item.method} className="rounded-xl bg-sky-900 p-6">
                <h3 className="mb-3 text-xl font-bold text-cyan-400">
                  {item.method}
                </h3>

                <p className="mb-4 text-sky-300">{item.description}</p>

                <div className="rounded-lg bg-sky-950 p-4 text-sm text-cyan-300">
                  {item.example}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Status Codes */}
        <div className="mb-12">
          <h2 className="mb-3 text-2xl font-bold">4. HTTP Status Codes</h2>

          <p className="mb-5 text-sky-300">
            Common HTTP response status codes.
          </p>

          <div className="grid gap-5 md:grid-cols-3">
            {statusCodes.map((item) => (
              <div key={item.code} className="rounded-xl bg-sky-900 p-6">
                <h3 className="mb-2 text-3xl font-bold text-cyan-400">
                  {item.code}
                </h3>

                <h4 className="mb-2 text-lg font-bold">{item.title}</h4>

                <p className="text-sm text-sky-300">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* API Fundamentals */}
        <div className="mb-12">
          <h2 className="mb-3 text-2xl font-bold">5. API Fundamentals</h2>

          <p className="mb-5 text-sky-300">
            Three basic concepts of API communication.
          </p>

          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-xl bg-sky-900 p-6">
              <h3 className="mb-3 text-xl font-bold text-cyan-400">
                1. API Endpoint
              </h3>

              <p className="mb-4 text-sm text-sky-300">
                A URL where API resources can be accessed.
              </p>

              <div className="rounded-lg bg-sky-950 p-3 text-sm text-cyan-300">
                /api/students
              </div>
            </div>

            <div className="rounded-xl bg-sky-900 p-6">
              <h3 className="mb-3 text-xl font-bold text-cyan-400">
                2. API Request
              </h3>

              <p className="mb-4 text-sm text-sky-300">
                A message sent by the client to the server.
              </p>

              <div className="rounded-lg bg-sky-950 p-3 text-sm text-cyan-300">
                GET /api/students/1
              </div>
            </div>

            <div className="rounded-xl bg-sky-900 p-6">
              <h3 className="mb-3 text-xl font-bold text-cyan-400">
                3. API Response
              </h3>

              <p className="mb-4 text-sm text-sky-300">
                Data returned by the server.
              </p>

              <div className="rounded-lg bg-sky-950 p-3 text-xs text-cyan-300">
                {'{"id":1,"name":"Rahul Sharma"}'}
              </div>
            </div>
          </div>
        </div>

        {/* Communication */}
        <div className="mb-12 rounded-xl bg-sky-900 p-6">
          <h2 className="mb-6 text-2xl font-bold">
            How API Communication Works
          </h2>

          <div className="flex flex-col items-center gap-4 text-center md:flex-row md:justify-center">
            <div className="w-full rounded-lg bg-sky-950 p-5 md:w-40">
              <h3 className="font-bold text-cyan-400">Client</h3>
              <p className="mt-2 text-sm text-sky-300">Sends request</p>
            </div>

            <p className="text-2xl text-cyan-400">👇🏻</p>

            <div className="w-full rounded-lg bg-sky-950 p-5 md:w-40">
              <h3 className="font-bold text-cyan-400">API Endpoint</h3>
              <p className="mt-2 text-sm text-sky-300">Receives request</p>
            </div>

            <p className="text-2xl text-cyan-400">👇🏻</p>

            <div className="w-full rounded-lg bg-sky-950 p-5 md:w-40">
              <h3 className="font-bold text-cyan-400">Server</h3>
              <p className="mt-2 text-sm text-sky-300">Returns response</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-sky-800 py-6 text-center">
          <p className="text-sm text-sky-400">
            RST API Request and Response Explorer
          </p>

          <p className="mt-2 text-xs text-sky-500">
            Educational Project | React, Vite and Tailwind CSS
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
