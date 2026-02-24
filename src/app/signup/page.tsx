"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Link from "next/link";
import toast from "react-hot-toast";

export default function Signup() {
  const router = useRouter();

  const [user, setUser] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [buttonDisabled, setButtonDisabled] = useState(true);

  const onSignup = async () => {
    try {
      setLoading(true);

      await axios.post("/api/users/signup", user);

      toast.success("Signup successful");

      router.push("/login");
    } catch (error: any) {
      toast.error(error.response?.data?.error || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user.username && user.email && user.password)
      setButtonDisabled(false);
    else
      setButtonDisabled(true);
  }, [user]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 to-purple-200">

      <div className="bg-white p-10 rounded-xl shadow-xl w-[360px] space-y-5">

        <h1 className="text-2xl font-bold text-center text-gray-800">
          Create Account
        </h1>

        <input
          className="border p-3 w-full rounded-lg bg-white text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="Username"
          value={user.username}
          onChange={(e) => setUser({ ...user, username: e.target.value })}
        />

        <input
          className="border p-3 w-full rounded-lg bg-white text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="Email"
          value={user.email}
          onChange={(e) => setUser({ ...user, email: e.target.value })}
        />

        <input
          type="password"
          className="border p-3 w-full rounded-lg bg-white text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="Password"
          value={user.password}
          onChange={(e) => setUser({ ...user, password: e.target.value })}
        />

        <button
          disabled={buttonDisabled || loading}
          onClick={onSignup}
          className={`w-full py-3 rounded-lg font-semibold transition
            ${buttonDisabled || loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-indigo-500 hover:bg-indigo-600 text-white"}`}
        >
          {loading ? "Processing..." : "Sign Up"}
        </button>

        <p className="text-center text-sm text-gray-600">
          Already have an account?
          <Link href="/login" className="text-indigo-600 ml-1">Login</Link>
        </p>

      </div>
    </div>
  );
}