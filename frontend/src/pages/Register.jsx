import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/auth/register", form);
    navigate("/");
  };

  return (
    <div className="flex h-screen justify-center items-center bg-gray-100">
      <form className="bg-white p-6 shadow rounded w-80" onSubmit={handleSubmit}>
        <h2 className="text-xl mb-4 font-semibold">Register</h2>

        <input
          className="border p-2 mb-3 w-full"
          placeholder="Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          className="border p-2 mb-3 w-full"
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          className="border p-2 mb-3 w-full"
          type="password"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button className="bg-green-500 text-white py-2 w-full rounded">
          Register
        </button>
      </form>
    </div>
  );
}