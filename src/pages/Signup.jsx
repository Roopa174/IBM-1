import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { useTranslation } from "react-i18next";
import { supabase } from "../lib/supabaseClient";

export default function Signup() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSignup(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    navigate("/login");
  }

  return (
    <div className="max-w-md mx-auto mt-20 p-6 rounded-xl border border-slate-800 bg-slate-950/70">

      {/* ⭐ REMOVED auth.signupTitle + auth.signupSubtitle */}
      <h1 className="text-xl font-semibold mb-2">Create your StockPro account</h1>
      <p className="text-sm text-slate-300 mb-4">
        Start using your personalized trading workspace in minutes.
      </p>

      {error && (
        <p className="text-red-400 text-xs mb-3">{error}</p>
      )}

      <form onSubmit={handleSignup} className="space-y-3 text-xs">
        <div>
          <label className="block text-slate-300 mb-1">
            Email
          </label>
          <input
            type="email"
            className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white outline-none"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-slate-300 mb-1">
            Password
          </label>
          <input
            type="password"
            className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white outline-none"
            placeholder="At least 6 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          disabled={loading}
          className="w-full bg-primary py-2 rounded-lg text-xs font-medium text-white hover:bg-primaryDark disabled:opacity-50"
        >
          {loading ? "Please wait..." : "Create account"}
        </button>
      </form>

      <p className="text-xs text-slate-400 mt-4">
        Already have an account?{" "}
        <Link to="/login" className="text-primary hover:underline">
          Log in
        </Link>
      </p>

      {/* ⭐ ADDED CONTENT (kept unchanged) */}
      <div className="mt-6 p-4 rounded-lg bg-slate-900/50 border border-slate-800 text-xs text-slate-300 space-y-2">
        <p className="font-semibold text-slate-200">
          Why create a StockPro account?
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Access your personalized watchlist and trading workspace.</li>
          <li>Sync settings automatically across all your devices.</li>
          <li>Get multi-language support in English, Tamil, and Hindi.</li>
          <li>Start learning through charts, market data, and guided tools.</li>
          <li>Upgrade anytime for advanced tools like alerts and layouts.</li>
        </ul>
      </div>
    </div>
  );
}
