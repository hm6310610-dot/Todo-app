
import { useState } from "react";
import { Check, Pencil, Trash2, X } from "lucide-react";
import { useTodos } from "../context/TodoContext";

const TodoItem = ({ todo }) => {
    const { toggleTodo, deleteTodo, updateTodo } = useTodos();

    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(todo.text);

    const handleUpdate = (e) => {
        e.preventDefault();

        if (!editText.trim()) return;

        updateTodo(todo.id, editText.trim());
        setIsEditing(false);
    };

    const handleCancel = () => {
        setEditText(todo.text);
        setIsEditing(false);
    };

    return (
        <div className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">

            <button
                onClick={() => toggleTodo(todo.id)}
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${todo.completed
                    ? "border-green-500 bg-green-500 text-white"
                    : "border-gray-300 text-transparent"
                    }`}
            >
                <Check size={15} />
            </button>

            <div className="min-w-0 flex-1">
                {isEditing ? (
                    <form onSubmit={handleUpdate} className="flex gap-2">
                        <input
                            autoFocus
                            value={editText}
                            onChange={(e) => setEditText(e.target.value)}
                            className="w-full rounded-lg border border-blue-400 px-2 py-1 outline-none"
                        />

                        <button type="submit" className="text-green-600">
                            <Check size={20} />
                        </button>

                        <button type="button" onClick={handleCancel} className="text-gray-500">
                            <X size={20} />
                        </button>
                    </form>
                ) : (
                    <p
                        className={`break-words ${todo.completed
                            ? "text-gray-400 line-through"
                            : "text-gray-700"
                            }`}
                    >
                        {todo.text}
                    </p>
                )}
            </div>

            {!isEditing && (
                <div className="flex shrink-0 items-center gap-2">
                    <button
                        onClick={() => {
                            setEditText(todo.text);
                            setIsEditing(true);
                        }}
                        className="text-blue-500 transition hover:text-blue-700"
                        aria-label="Edit task"
                    >
                        <Pencil size={18} />
                    </button>

                    <button
                        onClick={() => deleteTodo(todo.id)}
                        className="text-red-500 transition hover:text-red-700"
                        aria-label="Delete task"
                    >
                        <Trash2 size={18} />
                    </button>
                </div>
            )}

        </div>
    );
};

export default TodoItem;
