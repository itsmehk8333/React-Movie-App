import React from "react";

/**
 * props:
 *  - genres: array of genre strings (mapped to buttons)
 *  - selectedGenre: currently selected genre
 *  - onSelect: function to call with selected genre
 *
 * Requirement: clicking a button should console.log the selected genre.
 */
export default function GenreFilter({ genres, selectedGenre, onSelect }) {
  return (
    <div className="filter-box">
      <h3 className="filter-title">Filter by Genre</h3>
      <div className="filter-buttons">
        {genres.map((g) => (
          <button
            key={g}
            className={`filter-btn ${selectedGenre === g ? "active" : ""}`}
            onClick={() => {
              console.log(`Selected genre: ${g}`); // mandatory logging
              onSelect(g);
            }}
            type="button"
          >
            {g}
          </button>
        ))}
      </div>
    </div>
  );
}
