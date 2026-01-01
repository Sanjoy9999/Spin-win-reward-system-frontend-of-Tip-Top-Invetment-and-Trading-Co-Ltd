import { useMemo, useState } from "react";
import { Navigate } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "../app/hooks";
import { clearAuthError, loginRequested } from "../features/auth/authSlice";

export function LoginPage() {
  const dispatch = useAppDispatch();

  const isAuthenticated = useAppSelector((s) => s.auth.isAuthenticated);
  const error = useAppSelector((s) => s.auth.error);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const canSubmit = useMemo(() => {
    return email.trim().length > 0 && password.trim().length > 0;
  }, [email, password]);

  if (isAuthenticated) {
    return <Navigate to="/wheel" replace />;
  }

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <h1 className="text-2xl font-semibold text-center">Spin &amp; Win</h1>
        <p className="mt-1 text-sm text-slate-300 text-center">
          Login to spin and win prize.
        </p>

        <form
          className="mt-6 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            dispatch(loginRequested({ email, password }));
          }}
        >
          <div className="space-y-2">
            <label className="block text-sm font-medium" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              className="w-full rounded-xl border border-slate-700 bg-slate-950/50 px-3 py-2 text-slate-100 outline-none focus:ring-2 focus:ring-slate-400"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) dispatch(clearAuthError());
              }}
              aria-label="Email"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              className="w-full rounded-xl border border-slate-700 bg-slate-950/50 px-3 py-2 text-slate-100 outline-none focus:ring-2 focus:ring-slate-400"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) dispatch(clearAuthError());
              }}
              aria-label="Password"
            />
          </div>

          {error ? (
            <div
              className="rounded-xl border border-rose-700/50 bg-rose-950/40 px-3 py-2 text-sm text-rose-200"
              role="alert"
            >
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={!canSubmit}
            className="w-full rounded-xl bg-slate-100 px-4 py-2 font-semibold text-slate-950 disabled:opacity-50"
            aria-label="Login"
          >
            Login
          </button>
        </form>

        <div className="mt-6 rounded-xl border border-slate-800 bg-slate-950/30 p-3 text-sm text-slate-300">
          <div className="font-medium text-slate-200">Dummy logins</div>
          <ul className="mt-2 list-disc pl-5 space-y-1">
            <li>user1@test.com / password123</li>
            <li>user2@test.com / password123</li>
            <li>user3@test.com / password123</li>
            <li>user4@test.com / password123</li>
            <li>user5@test.com / password123</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
