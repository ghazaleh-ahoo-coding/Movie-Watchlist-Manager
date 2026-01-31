import { useState } from "react";

const GENRE = [
    "Comedy",
    "Sci-Fi",
    "Action",
    "Drama",
    "Thriller",
    "Horror",
    "Sport",
    "Western",
];

export default function MovieForm({ onAddMovie }) {
    const [title, setTitle] = useState("");
    const [genre, setGenre] = useState([]);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [error, setError] = useState("");


    function toggleGenre(item) {
        if (genre.includes(item)) {
            setGenre((prev) => prev.filter((g) => g !== item));
        } else {
            setGenre((prev) => [...prev, item]);
        }

        setDropdownOpen(false); // closes dropdown after select
    }

    function submit() {
        setError("");

        const cleanTitle = title.trim();
        if (!cleanTitle) return setError("Movie name is required");

        onAddMovie({
            name: cleanTitle,
            genre,
        });

        setTitle("");
        setGenre([]);
    }

    return (
        <div>
            <div className="field">
                <label className="label">Movie Name</label>
                <input
                    className="input"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Inception"
                />
            </div>


            <div className="field customDropdown">
                <label className="label">Genre</label>

                <div
                    className="dropdownSelect"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                >
                    {genre.length ? genre.join(", ") : "Select genre"}
                    <span className="arrow">▼</span>
                </div>

                {dropdownOpen && (
                    <ul className="dropdownList">
                        {GENRE.map((g) => (
                            <li
                                key={g}
                                onClick={() => toggleGenre(g)}
                                className={genre.includes(g) ? "selected" : ""}
                            >
                                {g}
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            <button onClick={submit}>Add</button>
            {error && <p className="error">{error}</p>}
        </div>
    );
}
