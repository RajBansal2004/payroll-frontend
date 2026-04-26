import { useState } from "react";
import API from "../../services/api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { Eye, EyeOff } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const login = async () => {
    if (!email || !password) {
      return toast.error("All fields required");
    }

    try {
      setLoading(true);

      const res = await API.post("/auth/login", {
        email,
        password
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
localStorage.setItem("user", JSON.stringify(res.data.user));

console.log("LOGIN USER:", res.data.user);
      toast.success("Login successful");
      navigate(`/${res.data.role}`);
    } catch {
      toast.error("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen">

      {/* LEFT SIDE */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-blue-600 to-indigo-700 text-white items-center justify-center p-10">
        <div>
          <h1 className="text-4xl font-bold mb-4">
            Payroll System
          </h1>
          <p className="text-lg opacity-90">
            Manage employees, attendance, salary & more in one place.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex w-full md:w-1/2 items-center justify-center bg-gray-50">

        <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">

          {/* 🔥 CENTER ALIGN */}
          <div className="text-center mb-6">
            <h2 className="text-2xl font-semibold text-gray-800">
              Welcome Back
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Please login to your account
            </p>
          </div>

          {/* EMAIL */}
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border rounded-lg mb-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
          />

          {/* 🔥 PASSWORD WITH EYE */}
          <div className="relative mb-4">
            <input
              type={show ? "text" : "password"}
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 border rounded-lg text-sm pr-10 focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <div
              onClick={() => setShow(!show)}
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500"
            >
              {show ? <EyeOff size={18} /> : <Eye size={18} />}
            </div>
          </div>

          {/* BUTTON */}
          <button
            onClick={login}
            disabled={loading}
            className={`w-full py-3 rounded-lg text-white text-sm font-medium ${
              loading
                ? "bg-gray-400"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </div>
      </div>
    </div>
  );
}