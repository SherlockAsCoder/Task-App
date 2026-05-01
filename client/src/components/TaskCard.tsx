import { useState } from "react";
import { Check, Trash2, Pencil, X, Save } from "lucide-react";
import type { Task } from "../types";

interface Props {
    task: Task;
    onUpdate: (id: string, data: Partial<Pick<Task, "title" | "completed">>) => Promise<void>;
    onDelete: (id: string) => Promise<void>;
}

export default function TaskCard({ task, onUpdate, onDelete }: Props) {
    const [editing, setEditing] = useState(false);
    const [title, setTitle] = useState(task.title);
    const [busy, setBusy] = useState(false);

    async function handleSave() {
        if (!title.trim() || title === task.title) {
            setEditing(false);
            setTitle(task.title);
            return;
        }
        setBusy(true);
        await onUpdate(task._id, { title: title.trim() });
        setBusy(false);
        setEditing(false);
    }

    async function handleToggle() {
        setBusy(true);
        await onUpdate(task._id, { completed: !task.completed });
        setBusy(false);
    }

    async function handleDelete() {
        setBusy(true);
        await onDelete(task._id);
    }

    return (
        <div className="fade-in group flex items-center gap-3 rounded-lg border border-border bg-surface-1 px-4 py-3 transition-colors hover:border-[#3a3a3a]">
            <button
                onClick={handleToggle}
                disabled={busy}
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-all ${task.completed
                    ? "border-accent bg-accent text-surface"
                    : "border-border hover:border-muted"
                    }`}
            >
                {task.completed && <Check size={12} strokeWidth={3} />}
            </button>
            {editing ? (
                <input
                    autoFocus
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") handleSave();
                        if (e.key === "Escape") {
                            setEditing(false);
                            setTitle(task.title);
                        }
                    }}
                    className="flex-1 bg-transparent font-mono text-sm text-white caret-accent focus:outline-none"
                />
            ) : (
                <span
                    className={`flex-1 text-sm transition-colors ${task.completed ? "text-muted line-through" : "text-[#e8e8e8]"
                        }`}
                >
                    {task.title}
                </span>
            )}
            <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                {editing ? (
                    <>
                        <button
                            onClick={handleSave}
                            disabled={busy}
                            className="rounded p-1.5 text-accent hover:bg-surface-3"
                        >
                            <Save size={14} />
                        </button>
                        <button
                            onClick={() => { setEditing(false); setTitle(task.title); }}
                            className="rounded p-1.5 text-muted hover:bg-surface-3"
                        >
                            <X size={14} />
                        </button>
                    </>
                ) : (
                    <>
                        <button
                            onClick={() => setEditing(true)}
                            className="rounded p-1.5 text-muted hover:bg-surface-3 hover:text-[#e8e8e8]"
                        >
                            <Pencil size={14} />
                        </button>
                        <button
                            onClick={handleDelete}
                            disabled={busy}
                            className="rounded p-1.5 text-muted hover:bg-surface-3 hover:text-red-400"
                        >
                            <Trash2 size={14} />
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}