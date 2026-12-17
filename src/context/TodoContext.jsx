
import { createContext, useContext, useEffect, useState } from "react";

const TodoContext = createContext();

export const TodoProvider = ({ children }) => {
    const [todos, setTodos] = useState(() => {
        const savedTodos = localStorage.getItem("myTodos");

        return savedTodos ? JSON.parse(savedTodos) : [];
    });

    // LocalStorage এ Todo Save
    useEffect(() => {
        localStorage.setItem("myTodos", JSON.stringify(todos));
    }, [todos]);

    // Add Todo
    const addTodo = (text) => {
        const newTodo = {
            id: crypto.randomUUID(),
            text,
            completed: false,
            createdAt: new Date().toISOString(),
        };

        setTodos((prev) => [...prev, newTodo]);
    };

    // Complete Todo
    const toggleTodo = (id) => {
        setTodos((prev) =>
            prev.map((todo) =>
                todo.id === id
                    ? { ...todo, completed: !todo.completed }
                    : todo
            )
        );
    };

    // Delete Todo
    const deleteTodo = (id) => {
        setTodos((prev) =>
            prev.filter((todo) => todo.id !== id)
        );
    };

    // Edit Todo
    const updateTodo = (id, newText) => {
        setTodos((prev) =>
            prev.map((todo) =>
                todo.id === id
                    ? { ...todo, text: newText }
                    : todo
            )
        );
    };

    return (
        <TodoContext.Provider
            value={{
                todos,
                addTodo,
                toggleTodo,
                deleteTodo,
                updateTodo,
            }}
        >
            {children}
        </TodoContext.Provider>
    );
};

// Custom Hook
export const useTodos = () => {
    return useContext(TodoContext);
};

