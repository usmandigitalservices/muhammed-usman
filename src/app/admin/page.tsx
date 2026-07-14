"use client";

import { useState, useEffect } from "react";

interface Email {
  id: string;
  email: string;
  created_at: string;
}

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [isAuthed, setIsAuthed] = useState(false);
  const [emails, setEmails] = useState<Email[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    if (res.ok) {
      setIsAuthed(true);
      fetchEmails();
    } else {
      setError("Invalid password");
    }
    setLoading(false);
  };

  const fetchEmails = async () => {
    const res = await fetch("/api/admin/emails");
    if (res.ok) {
      const data = await res.json();
      setEmails(data.emails);
    }
  };

  const handleLogout = () => {
    document.cookie = "admin_token=; path=/; max-age=0";
    setIsAuthed(false);
    setEmails([]);
    setPassword("");
  };

  useEffect(() => {
    if (isAuthed) fetchEmails();
  }, [isAuthed]);

  if (!isAuthed) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="bg-[#111] border border-white/20 rounded-2xl p-8 w-full max-w-sm">
          <h1 className="text-white text-2xl font-bold text-center mb-6">
            Admin Panel
          </h1>
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-12 bg-white/10 border border-white/20 rounded-lg px-5 text-white placeholder:text-white/40 font-medium"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-white text-black h-12 rounded-lg font-medium disabled:opacity-50"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
          {error && (
            <p className="text-red-400 text-sm mt-3 text-center">{error}</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Contact Submissions</h1>
          <div className="flex items-center gap-4">
            <span className="text-white/50 text-sm">
              {emails.length} submission{emails.length !== 1 ? "s" : ""}
            </span>
            <button
              onClick={handleLogout}
              className="bg-white/10 border border-white/20 text-white px-4 py-2 rounded-lg text-sm hover:bg-white/20 transition"
            >
              Logout
            </button>
          </div>
        </div>

        {emails.length === 0 ? (
          <div className="text-center text-white/50 py-20">
            No submissions yet.
          </div>
        ) : (
          <div className="border border-white/20 rounded-xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-white/5 border-b border-white/20">
                  <th className="text-left px-6 py-4 text-sm font-semibold text-white/70">
                    #
                  </th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-white/70">
                    Email
                  </th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-white/70">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody>
                {emails.map((item, index) => (
                  <tr
                    key={item.id}
                    className="border-b border-white/10 hover:bg-white/5 transition"
                  >
                    <td className="px-6 py-4 text-white/50 text-sm">
                      {index + 1}
                    </td>
                    <td className="px-6 py-4 font-medium">{item.email}</td>
                    <td className="px-6 py-4 text-white/50 text-sm">
                      {new Date(item.created_at).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
