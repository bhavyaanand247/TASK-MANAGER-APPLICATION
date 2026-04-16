export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#020617] text-white p-6">

      <h1 className="text-3xl font-bold mb-6">Dashboard 🚀</h1>

      <div className="grid grid-cols-3 gap-6">

        <div className="bg-[#1e293b] p-6 rounded-xl shadow-lg hover:scale-105 transition">
          <h2 className="text-gray-400">Total Users</h2>
          <p className="text-2xl font-bold">120</p>
        </div>

        <div className="bg-[#1e293b] p-6 rounded-xl shadow-lg hover:scale-105 transition">
          <h2 className="text-gray-400">Revenue</h2>
          <p className="text-2xl font-bold">$540</p>
        </div>

        <div className="bg-[#1e293b] p-6 rounded-xl shadow-lg hover:scale-105 transition">
          <h2 className="text-gray-400">Tasks</h2>
          <p className="text-2xl font-bold">32</p>
        </div>

      </div>

    </div>
  );
}