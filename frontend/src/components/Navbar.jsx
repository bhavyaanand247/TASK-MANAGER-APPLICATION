export default function Navbar() {
  return (
    <div className="bg-[#020617] border-b border-white/10 p-4 flex justify-between items-center">
      <h1 className="text-white font-bold text-xl">MyApp</h1>
      <button className="bg-red-500 px-4 py-1 rounded hover:bg-red-600 transition">
        Logout
      </button>
    </div>
  );
}