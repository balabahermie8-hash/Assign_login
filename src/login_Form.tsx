import React, { useState } from "react";
import { toast } from "react-hot-toast";
import Confetti from "react-confetti";

interface LoginFormData {
  email: string;
  password: string;
}

const LoginForm = () => {
  const [formData, setFormData] = useState<LoginFormData>({
    email: "",
    password: "",
  });

  const [showConfetti, setShowConfetti] = useState(false);

  const handleLogin = (e: React.SubmitEvent) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      toast.error("Please enter your email and password.");
      return;
    }

    toast.success("Login successful!");
    setShowConfetti(true);

    setTimeout(() => {
      setShowConfetti(false);
    }, 3000);
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center px-4 py-10">
      {showConfetti && <Confetti className="pointer-events-none absolute inset-0" />}

      <div className="relative w-full max-w-md overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-900/95 p-8 shadow-[0_20px_60px_rgba(15,23,42,0.55)]">
        <div className="mb-6 text-center">
          <p className="text-sm uppercase tracking-[0.32em] text-emerald-400/80">Welcome back</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-100">Login to continue</h2>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            Enter your email and password to access your account.
          </p>
        </div>

        <form className="space-y-4" onSubmit={handleLogin}>
          <label className="block text-sm text-slate-300">
            <span className="mb-2 block">Email</span>
            <input
              className="w-full rounded-3xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  email: e.target.value,
                })
              }
            />
          </label>

          <label className="block text-sm text-slate-300">
            <span className="mb-2 block">Password</span>
            <input
              className="w-full rounded-3xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
              type="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  password: e.target.value,
                })
              }
            />
          </label>

          <button
            type="submit"
            className="w-full rounded-3xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;