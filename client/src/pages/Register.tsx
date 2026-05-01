import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
    const { register, loading } = useAuth();
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState<"user" | "admin">("user");
    const [error, setError] = useState("");

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setError("");
        try {
            await register(name, email, password, role);
            navigate("/login");
        } catch (err: any) {
            setError(err.response?.data?.message ?? "Registration failed");
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center px-4">
            <div className="w-full max-w-sm">
                <div className="mb-8">
                    <span className="font-mono text-xs text-muted">TASKAPP</span>
                    <h1 className="mt-1 text-2xl font-light tracking-tight text-white">
                        Create account
                    </h1>
                </div>
                <form onSubmit={handleSubmit} className="space-y-3">
                    <input
                        type="text"
                        placeholder="Full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        minLength={2}
                        className="w-full rounded-lg border border-border bg-surface-1 px-4 py-3 text-sm text-white placeholder:text-muted focus:border-[#4a4a4a] transition-colors"
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full rounded-lg border border-border bg-surface-1 px-4 py-3 text-sm text-white placeholder:text-muted focus:border-[#4a4a4a] transition-colors"
                    />
                    <input
                        type="password"
                        placeholder="Password (min 6 chars)"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        minLength={6}
                        className="w-full rounded-lg border border-border bg-surface-1 px-4 py-3 text-sm text-white placeholder:text-muted focus:border-[#4a4a4a] transition-colors"
                    />

                    {/* Role selector */}
                    <div className="grid grid-cols-2 gap-2">
                        <button
                            type="button"
                            onClick={() => setRole("user")}
                            className={`rounded-lg border px-4 py-3 text-sm font-medium transition-colors ${role === "user"
                                ? "border-accent bg-accent/10 text-accent"
                                : "border-border bg-surface-1 text-muted hover:border-[#4a4a4a]"
                                }`}
                        >
                            User
                        </button>
                        <button
                            type="button"
                            onClick={() => setRole("admin")}
                            className={`rounded-lg border px-4 py-3 text-sm font-medium transition-colors ${role === "admin"
                                ? "border-accent bg-accent/10 text-accent"
                                : "border-border bg-surface-1 text-muted hover:border-[#4a4a4a]"
                                }`}
                        >
                            Admin
                        </button>
                    </div>

                    {error && <p className="text-xs text-red-400">{error}</p>}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-lg bg-accent py-3 text-sm font-medium text-surface transition-opacity hover:opacity-90 disabled:opacity-50"
                    >
                        {loading ? "Creating account…" : "Create account"}
                    </button>
                </form>
                <p className="mt-5 text-center text-xs text-muted">
                    Have an account?{" "}
                    <Link to="/login" className="text-[#e8e8e8] hover:text-white">
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
}