
import { useMemo, useState } from "react";
import { CheckCircle2, ClipboardList } from "lucide-react";

import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoFilter from "./components/TodoFilter";
import TodoStats from "./components/TodoStats";

import { useTodos } from "./context/TodoContext";

const App = () => {
  const { todos } = useTodos();

  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  // Search and Filter
  const filteredTodos = useMemo(() => {
    return todos.filter((todo) => {
      const matchesSearch = todo.text
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        filter === "all" ||
        (filter === "active" && !todo.completed) ||
        (filter === "completed" && todo.completed);

      return matchesSearch && matchesFilter;
    });
  }, [todos, filter, search]);

  return (
    <div className="min-h-screen px-4 py-10 sm:py-16">

      <div className="mx-auto max-w-2xl">

        {/* Header */}
        <header className="mb-8 text-center">
          <div className="mb-3 flex justify-center">
            <div className="rounded-2xl bg-blue-600 p-3 text-white">
              <ClipboardList size={32} />
            </div>
          </div>

          <h1 className="text-3xl font-bold text-gray-800 sm:text-4xl">
            My Todo App
          </h1>

          <p className="mt-2 text-gray-500">
            Organize your tasks and stay productive.
          </p>
        </header>

        {/* Main Card */}
        <main className="rounded-2xl border border-gray-100 bg-white p-5 shadow-lg sm:p-8">

          {/* Statistics */}
          <TodoStats todos={todos} />

          {/* Add Todo */}
          <TodoForm />

          {/* Search and Filter */}
          <TodoFilter
            filter={filter}
            setFilter={setFilter}
            search={search}
            setSearch={setSearch}
          />

          {/* Todo List */}
          <TodoList todos={filteredTodos} />

          {/* Footer */}
          <div className="mt-6 flex items-center justify-center gap-2 border-t border-gray-100 pt-5 text-sm text-gray-400">
            <CheckCircle2 size={17} />
            <span>Stay focused. Get things done!</span>
          </div>

        </main>

      </div>
    </div>
  );
};

export default App;
