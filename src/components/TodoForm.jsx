
import { useState } from "react";
import { Plus } from "lucide-react";
import { useTodos } from "../context/TodoContext";

const TodoForm = () => {
    const [text, setText] = useState("");
    const { addTodo } = useTodos();

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!text.trim()) return;

        addTodo(text.trim());
        setText("");
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="flex gap-3"
        >
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="What needs to be done?"
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <button
                type="submit"
                className="flex shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700"
            >
                <Plus size={20} />
                Add
            </button>
        </form>
    );
};

export default TodoForm;
