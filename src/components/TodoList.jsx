
import TodoItem from "./TodoItem";

const TodoList = ({ todos }) => {
    if (todos.length === 0) {
        return (
            <div className="py-12 text-center">
                <p className="text-lg font-medium text-gray-500">
                    No tasks found!
                </p>
                <p className="mt-1 text-sm text-gray-400">
                    Add a new task to get started.
                </p>
            </div>
        );
    }

    return (
        <div className="mt-5 space-y-3">
            {todos.map((todo) => (
                <TodoItem key={todo.id} todo={todo} />
            ))}
        </div>
    );
};

export default TodoList;
