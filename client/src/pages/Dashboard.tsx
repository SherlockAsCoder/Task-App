import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { Plus, LogOut, ShieldCheck, ListFilter } from "lucide-react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import TaskCard from "../components/TaskCard";
import type { Task } from "../types";

type Filter = "all" | "active" | "done";

export default function Dashboard() {
    const { user, logout } = useAuth();
    const [tasks, setTasks] = useState<Task[]>([]);
    const [newTitle, setNewTitle] = useState("");
    const [filter, setFilter] = useState<Filter>("all");
    const [loading, setLoading] = useState(true);
    const [creating, setCreating] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        api
            .get<Task[]>("/tasks")
            .then((r) => setTasks(r.data))
            .catch(() => setError("Failed to load tasks"))
            .finally(() => setLoading(false));
    }, []);

    async function handleCreate(e: FormEvent) {
        e.preventDefault();
        if (!newTitle.trim()) return;
        setCreating(true);
        try {
            const { data } = await api.post<Task>("/tasks", { title: newTitle.trim() });
            setTasks((prev) => [data, ...prev]);
            setNewTitle("");
        } catch {
            setError("Failed to create task");
        } finally {
            setCreating(false);
        }
    }

    async function handleUpdate(
        id: string,
        patch: Partial<Pick<Task, "title" | "completed">>,
    ) {
        const { data } = await api.put<Task>(`/tasks/${id}`, patch);
        setTasks((prev) => prev.map((t) => (t._id === id ? data : t)));
    }

    async function handleDelete(id: string) {
        await api.delete(`/tasks/${id}`);
        setTasks((prev) => prev.filter((t) => t._id !== id));
    }

    const visible = tasks.filter((t) => {
        if (filter === "active") return !t.completed;
        if (filter === "done") return t.completed;
        return true;
    });

    const counts = {
        all: tasks.length,
        active: tasks.filter((t) => !t.completed).length,
        done: tasks.filter((t) => t.completed).length,
    };

    return (
        <div className="mx-auto min-h-screen max-w-xl px-4 py-10">
            <header className="mb-8 flex items-center justify-between">
                <div>
                    <span className="font-mono text-xs text-muted">TASKAPP</span>
                    <h1 className="mt-0.5 text-lg font-light text-white">My tasks</h1>
                </div>
                <div className="flex items-center gap-2">
                    {user?.role === "admin" && (
                        <Link
                            to="/admin"
                            className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs text-muted transition-colors hover:border-[#3a3a3a] hover:text-[#e8e8e8]"
                        >
                            <ShieldCheck size={13} />
                            Admin
                        </Link>
                    )}
                    <button
                        onClick={logout}
                        className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs text-muted transition-colors hover:border-[#3a3a3a] hover:text-[#e8e8e8]"
                    >
                        <LogOut size={13} />
                        Sign out
                    </button>
                </div>
            </header>
            <form onSubmit={handleCreate} className="mb-6 flex gap-2">
                <input
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Add a task…"
                    maxLength={200}
                    className="flex-1 rounded-lg border border-border bg-surface-1 px-4 py-3 text-sm text-white placeholder:text-muted focus:border-[#4a4a4a] transition-colors"
                />
                <button
                    type="submit"
                    disabled={creating || !newTitle.trim()}
                    className="flex items-center gap-1.5 rounded-lg bg-accent px-4 py-3 text-sm font-medium text-surface transition-opacity hover:opacity-90 disabled:opacity-40"
                >
                    <Plus size={16} strokeWidth={2.5} />
                </button>
            </form>
            <div className="mb-4 flex items-center gap-1 border-b border-border pb-3">
                <ListFilter size={13} className="mr-1 text-muted" />
                {(["all", "active", "done"] as Filter[]).map((f) => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`rounded px-3 py-1 text-xs capitalize transition-colors ${filter === f
                            ? "bg-surface-2 text-white"
                            : "text-muted hover:text-[#e8e8e8]"
                            }`}
                    >
                        {f}
                        <span className="ml-1.5 font-mono text-[10px] opacity-60">
                            {counts[f]}
                        </span>
                    </button>
                ))}
            </div>
            {error && (
                <p className="mb-4 rounded-lg border border-red-900 bg-red-950/30 px-4 py-3 text-xs text-red-400">
                    {error}
                </p>
            )}
            {loading ? (
                <div className="space-y-2">
                    {[...Array(3)].map((_, i) => (
                        <div
                            key={i}
                            className="h-12 animate-pulse rounded-lg bg-surface-1"
                        />
                    ))}
                </div>
            ) : visible.length === 0 ? (
                <p className="py-12 text-center text-sm text-muted">
                    {filter === "all" ? "No tasks yet — add one above." : `No ${filter} tasks.`}
                </p>
            ) : (
                <div className="space-y-2">
                    {visible.map((task) => (
                        <TaskCard
                            key={task._id}
                            task={task}
                            onUpdate={handleUpdate}
                            onDelete={handleDelete}
                        />
                    ))}
                </div>
            )}
            {tasks.length > 0 && (
                <p className="mt-6 text-center font-mono text-[11px] text-muted">
                    {counts.done}/{counts.all} completed
                </p>
            )}
        </div>
    );
}