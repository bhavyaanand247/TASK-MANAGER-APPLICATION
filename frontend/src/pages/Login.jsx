import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f172a] via-[#020617] to-black">
  <div className="bg-[#1e293b]/80 backdrop-blur-lg p-8 rounded-2xl shadow-2xl border border-white/10 w-[350px]">

    <h2 className="text-2xl font-bold text-white text-center mb-6">
      Welcome Back 👋
    </h2>

    <input
      type="email"
      placeholder="Email"
      className="w-full mb-4 p-3 rounded-lg bg-[#020617] text-white border border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />

    <input
      type="password"
      placeholder="Password"
      className="w-full mb-6 p-3 rounded-lg bg-[#020617] text-white border border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />

    <button className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 hover:scale-105 transition transform">
      Login
    </button>
  </div>
</div>
  );
}

export default Login;