"use client";

import axios from "axios";
import React from "react";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Profile() {
  const router = useRouter();

  type User = {
    _id: string;
    username: string;
  } | null;

  const [data, setData] = React.useState<User>(null);

  // logout
  const logout = async () => {
    await axios.get("/api/users/logout");
    toast.success("Logged out");
    router.push("/login");
  };

  // fetch user
  const getUser = async () => {
    const res = await axios.get("/api/users/me");
    setData(res.data.user);
  };

  React.useEffect(() => {
    getUser();
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 to-black">
      <div className="bg-white p-10 rounded-xl shadow-xl w-[350px] space-y-6 text-center">

        <h1 className="text-3xl font-bold text-gray-800">
          Profile
        </h1>

        {data && (
          <Link
            href={`/profile/${data._id}`}
            className="block bg-amber-400 py-2 rounded font-semibold text-black hover:bg-amber-500"
          >
            {data.username}
          </Link>
        )}

        <button
          onClick={logout}
          className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>

      </div>
    </div>
  );
}