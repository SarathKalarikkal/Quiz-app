const StudentDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-2xl font-bold mb-6">Student Dashboard</h1>

      <div className="bg-white p-6 rounded-xl shadow mb-6">
        <p><strong>Name:</strong> Anu</p>
        <p><strong>Level:</strong> Intermediate</p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="font-semibold mb-4">Completed Topics</h3>
        {[
          ["HTML Basics", 7.5],
          ["CSS Basics", 6.0],
        ].map(([topic, score]) => (
          <div key={topic as string} className="mb-3">
            <div className="flex justify-between text-sm">
              <span>{topic}</span>
              <span>{score}/10</span>
            </div>
            <div className="w-full bg-gray-200 h-2 rounded-full">
              <div
                className="bg-green-500 h-2 rounded-full"
                style={{ width: `${(score as number) * 10}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StudentDashboard;