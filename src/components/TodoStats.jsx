
const TodoStats = ({ todos }) => {
    const total = todos.length;

    const completed = todos.filter(
        (todo) => todo.completed
    ).length;

    const pending = total - completed;

    const stats = [
        {
            title: "Total Tasks",
            count: total,
            color: "text-blue-600",
            bg: "bg-blue-50",
        },
        {
            title: "Completed",
            count: completed,
            color: "text-green-600",
            bg: "bg-green-50",
        },
        {
            title: "Pending",
            count: pending,
            color: "text-orange-600",
            bg: "bg-orange-50",
        },
    ];

    return (
        <div className="mb-6 grid grid-cols-3 gap-3">
            {stats.map((stat) => (
                <div
                    key={stat.title}
                    className={`rounded-xl p-4 ${stat.bg}`}
                >
                    <p className="text-xs text-gray-500 sm:text-sm">
                        {stat.title}
                    </p>

                    <h2 className={`mt-2 text-2xl font-bold ${stat.color}`}>
                        {stat.count}
                    </h2>
                </div>
            ))}
        </div>
    );
};

export default TodoStats;
