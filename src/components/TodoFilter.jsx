
import { Search } from "lucide-react";

const TodoFilter = ({
    filter,
    setFilter,
    search,
    setSearch,
}) => {
    const filters = ["all", "active", "completed"];

    return (
        <div className="mt-6 space-y-4">

            {/* Search */}
            <div className="relative">
                <Search
                    size={19}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search your tasks..."
                    className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 outline-none focus:border-blue-500"
                />
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2">
                {filters.map((item) => (
                    <button
                        key={item}
                        onClick={() => setFilter(item)}
                        className={`rounded-lg px-4 py-2 text-sm font-medium capitalize transition ${filter === item
                                ? "bg-blue-600 text-white"
                                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                            }`}
                    >
                        {item}
                    </button>
                ))}
            </div>

        </div>
    );
};

export default TodoFilter;
