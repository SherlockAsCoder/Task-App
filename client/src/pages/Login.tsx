import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
    const { login, loading } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setError("");
        try {
            await login(email, password);
            navigate("/");
        } catch (err: any) {
            setError(err.response?.data?.message ?? "Login failed");
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center px-4">
            <div className="w-full max-w-sm">
                <div className="mb-8">
                    <span className="font-mono text-xs text-muted">TASKAPP</span>
                    <h1 className="mt-1 text-2xl font-light tracking-tight text-white">
                        Sign in
                    </h1>
                </div>
                <form onSubmit={handleSubmit} className="space-y-3">
                    <div>
                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full rounded-lg border border-border bg-surface-1 px-4 py-3 text-sm text-white placeholder:text-muted focus:border-[#4a4a4a] transition-colors"
                        />
                    </div>
                    <div>
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full rounded-lg border border-border bg-surface-1 px-4 py-3 text-sm text-white placeholder:text-muted focus:border-[#4a4a4a] transition-colors"
                        />
                    </div>
                    {error && (
                        <p className="text-xs text-red-400">{error}</p>
                    )}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-lg bg-accent py-3 text-sm font-medium text-surface transition-opacity hover:opacity-90 disabled:opacity-50"
                    >
                        {loading ? "Signing in…" : "Sign in"}
                    </button>
                </form>
                <p className="mt-5 text-center text-xs text-muted">
                    No account?{" "}
                    <Link to="/register" className="text-[#e8e8e8] hover:text-white">
                        Register
                    </Link>
                </p>
            </div>
        </div>
    );
}