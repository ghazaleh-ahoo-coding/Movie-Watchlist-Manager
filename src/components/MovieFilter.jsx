export default function MovieFilter({ currentFilter, onChangeFilter }) {
    return (
        <div className="filterContainer">
            <button
                className={`filterBtn ${currentFilter === "All" ? "active" : ""}`}
                onClick={() => onChangeFilter("All")}
            >
                All
            </button>
            <button
                className={`filterBtn ${currentFilter === "Watched" ? "active" : ""}`}
                onClick={() => onChangeFilter("Watched")}
            >
                Watched
            </button>
            <button
                className={`filterBtn ${currentFilter === "Unwatched" ? "active" : ""}`}
                onClick={() => onChangeFilter("Unwatched")}
            >
                Unwatched
            </button>
        </div>
    );
}
