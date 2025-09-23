"use client";

import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "提交失败");
      setStatus("success");
      setMessage("已加入 Waitlist，感谢！");
      setEmail("");
    } catch (err: any) {
      setStatus("error");
      setMessage(err?.message || "请求失败");
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-semibold mb-2">道合网 Waitlist</h1>
        <p className="text-sm text-neutral-500 mb-6">留下邮箱，第一时间获取更新</p>
        <form onSubmit={submit} className="flex gap-2">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="flex-1 rounded-md border border-neutral-300 px-3 py-2 outline-none focus:ring-2 focus:ring-black/20 dark:bg-neutral-900 dark:border-neutral-700"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="rounded-md bg-black text-white px-4 py-2 disabled:opacity-60"
          >
            {status === "loading" ? "加入中…" : "Join Waitlist"}
          </button>
        </form>
        {message && (
          <p className={`mt-3 text-sm ${status === "error" ? "text-red-600" : "text-green-600"}`}>{message}</p>
        )}
      </div>
    </main>
  );
}
