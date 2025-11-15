import React from "react";

/**
 * props:
 *  - movies: array of movie objects to display (mapped into table / cards)
 *
 * Mapping is mandatory (used below).
 */
export default function MovieList({ movies }) {
  return (
    <div className="movie-list">
      {/* Desktop table */}
      <div className="table-wrapper desktop">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Genre</th>
              <th className="center">Year</th>
            </tr>
          </thead>
          <tbody>
            {movies.map((m, idx) => (
              <tr key={m.title + idx} className={idx % 2 === 0 ? "row-light" : "row-dark"}>
                <td>{m.title}</td>
                <td>{m.genre}</td>
                <td className="center">{m.year}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="mobile">
        {movies.map((m, idx) => (
          <div className="movie-card" key={m.title + idx}>
            <div className="movie-head">
              <span className="movie-title">{m.title}</span>
              <span className="movie-year">{m.year}</span>
            </div>
            <div className="movie-genre">{m.genre}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
