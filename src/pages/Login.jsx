import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { useTranslation } from "react-i18next";
import { supabase } from "../lib/supabaseClient";

export default function Login() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { lang } = useLanguage();

  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.email || !form.password) {
      setError("Email and password are required.");
      return;
    }

    setLoading(true);
    try {
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: form.email,
        password: form.password,
      });

      if (authError) {
        setError(authError.message);
      } else {
        navigate("/");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center">
      <div className="mt-6 w-full max-w-md rounded-2xl border border-slate-800 bg-slate-950/70 p-5 text-xs shadow-xl reveal">

        {/* ✔️ Removed all auth.* titles — simple fixed text */}
        <h1 className="text-lg font-semibold">Welcome back</h1>
        <p className="mt-1 text-[11px] text-slate-400">
          Log in to your StockPro account to continue.
        </p>

        <form className="mt-4 space-y-3" onSubmit={handleSubmit}>
          <div>
            <label className="mb-1 block text-[11px] text-slate-300">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={onChange}
              className="w-full rounded-lg border border-slate-700 bg-bg px-3 py-2 text-xs text-slate-100 outline-none focus:border-accent"
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-[11px] text-slate-300">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={onChange}
              className="w-full rounded-lg border border-slate-700 bg-bg px-3 py-2 text-xs text-slate-100 outline-none focus:border-accent"
              placeholder="••••••••"
              required
            />
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-[11px] text-slate-300">
              <input
                type="checkbox"
                className="h-3 w-3 rounded border-slate-600 bg-bg text-primary focus:ring-accent"
              />
              <span>Remember me</span>
            </label>
            <button
              type="button"
              className="text-[11px] text-accent hover:underline"
            >
              Forgot password?
            </button>
          </div>

          {error && (
            <p className="mt-1 text-[11px] text-red-400">{error}</p>
          )}

          <button
            type="submit"
            className="mt-2 w-full rounded-full bg-primary px-3 py-2 text-xs font-medium text-white hover:bg-primaryDark disabled:opacity-60"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Log in"}
          </button>
        </form>

        <p className="mt-4 text-[11px] text-slate-400">
          Don't have an account?{" "}
          <Link to="/signup" className="text-accent hover:underline">
            Create one
          </Link>
        </p>

        {/* Extra content block */}
        <div className="mt-6 p-4 rounded-lg bg-slate-900/50 border border-slate-800 text-xs text-slate-300 space-y-2">
          <p className="font-semibold text-slate-200">Why log in?</p>

          <ul className="list-disc pl-5 space-y-1">
            <li>Access your personalized trading dashboard.</li>
            <li>Sync your watchlists and saved layouts.</li>
            <li>Continue learning from where you left off.</li>
            <li>Enjoy a smoother and faster trading experience.</li>
            <li>Your workspace stays synced across all devices.</li>
          </ul>
        </div>

      </div>
    </div>
  );
}
