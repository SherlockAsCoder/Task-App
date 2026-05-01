import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, User } from "lucide-react";
import api from "../api/axios";
import type { Task, User as UserType } from "../types";

interface AdminTask extends Omit<Task, "userId"> {
    userId: Pick<UserType, "_id" | "name" | "email" | "role">;
}

export default function AdminPanel() {
    const [tasks, setTasks] = useState<AdminTask[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        api
            .get<AdminTask[]>("/tasks/admin/all")
            .then((r) => setTasks(r.data))
            .catch(() => setError("Failed to load all tasks"))
            .finally(() => setLoading(false));
    }, []);

    const grouped = tasks.reduce<Record<string, { user: AdminTask["userId"]; tasks: AdminTask[] }>>(
        (acc, task) => {
            const uid = task.userId._id;
            if (!acc[uid]) acc[uid] = { user: task.userId, tasks: [] };
            acc[uid].tasks.push(task);
            return acc;
        },
        {},
    );

    const totalDone = tasks.filter((t) => t.completed).length;

    return (
        <div className="mx-auto min-h-screen max-w-2xl px-4 py-10">
            <header className="mb-8 flex items-center justify-between">
                <div>
                    <Link
                        to="/"
                        className="mb-2 flex items-center gap-1.5 text-xs text-muted hover:text-[#e8e8e8]"
                    >
                        <ArrowLeft size={13} />
                        Back
                    </Link>
                    <span className="font-mono text-xs text-muted">ADMIN</span>
                    <h1 className="mt-0.5 text-lg font-light text-white">All tasks</h1>
                </div>
                <div className="text-right font-mono text-xs text-muted">
                    <div>{tasks.length} total</div>
                    <div>{totalDone} done</div>
                    <div>{Object.keys(grouped).length} users</div>
                </div>
            </header>
            {error && (
                <p className="mb-6 rounded-lg border border-red-900 bg-red-950/30 px-4 py-3 text-xs text-red-400">
                    {error}
                </p>
            )}
            {loading ? (
                <div className="space-y-4">
                    {[...Array(2)].map((_, i) => (
                        <div key={i} className="h-32 animate-pulse rounded-lg bg-surface-1" />
                    ))}
                </div>
            ) : Object.keys(grouped).length === 0 ? (
                <p className="py-12 text-center text-sm text-muted">No tasks found.</p>
            ) : (
                <div className="space-y-6">
                    {Object.values(grouped).map(({ user, tasks: userTasks }) => (
                        <div
                            key={user._id}
                            className="fade-in rounded-lg border border-border bg-surface-1 overflow-hidden"
                        >
                            <div className="flex items-center justify-between border-b border-border px-4 py-3">
                                <div className="flex items-center gap-2.5">
                                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-surface-3">
                                        <User size={13} className="text-muted" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-white">{user.name}</p>
                                        <p className="text-[11px] text-muted">{user.email}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    {user.role === "admin" && (
                                        <span className="rounded border border-accent/30 bg-accent/10 px-2 py-0.5 font-mono text-[10px] text-accent">
                                            admin
                                        </span>
                                    )}
                                    <span className="font-mono text-[11px] text-muted">
                                        {userTasks.filter((t) => t.completed).length}/{userTasks.length}
                                    </span>
                                </div>
                            </div>
                            <ul className="divide-y divide-border">
                                {userTasks.map((task) => (
                                    <li
                                        key={task._id}
                                        className="flex items-center gap-3 px-4 py-2.5"
                                    >
                                        <span
                                            className={`h-1.5 w-1.5 shrink-0 rounded-full ${task.completed ? "bg-accent" : "bg-border"
                                                }`}
                                        />
                                        <span
                                            className={`flex-1 text-sm ${task.completed ? "text-muted line-through" : "text-[#e8e8e8]"
                                                }`}
                                        >
                                            {task.title}
                                        </span>
                                        <span className="font-mono text-[10px] text-muted">
                                            {new Date(task.createdAt).toLocaleDateString()}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}