"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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
    } catch (err: unknown) {
      setStatus("error");
      const msg = err instanceof Error ? err.message : typeof err === "string" ? err : "请求失败";
      setMessage(msg);
    }
  }

  return (
    <main className="relative min-h-screen flex items-center justify-center p-6 overflow-hidden">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(1000px_600px_at_50%_-100px,rgba(56,189,248,0.25),transparent_60%),conic-gradient(from_210deg_at_70%_30%,rgba(147,51,234,0.15),transparent_30%),radial-gradient(800px_400px_at_10%_90%,rgba(34,197,94,0.2),transparent_60%)] blur-2xl"></div>
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
        >
          <Sparkles className="w-64 h-64 text-cyan-400/30" />
        </motion.div>
      </motion.div>

      <div className="w-full max-w-md">
        <div className="flex items-center gap-2 mb-2">
          <motion.div
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Sparkles className="w-6 h-6 text-cyan-500" />
          </motion.div>
          <h1 className="text-3xl font-semibold">道合网 Waitlist</h1>
        </div>
        <p className="text-sm text-neutral-500 mb-6">留下邮箱，第一时间获取更新</p>
        <form onSubmit={submit} className="flex gap-2">
          <div className="relative flex-1">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
            <Input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="pl-9"
            />
          </div>
          <Button type="submit" disabled={status === "loading"}>
            {status === "loading" ? "加入中…" : "Join Waitlist"}
          </Button>
        </form>
        {message && (
          <p className={`mt-3 text-sm ${status === "error" ? "text-red-600" : "text-green-600"}`}>{message}</p>
        )}
      </div>
    </main>
  );
}
