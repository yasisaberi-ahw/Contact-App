import React from "react";
import "../styles/search.css";

function SearchBar({ search, setSearch }) {
  return (
    <div className="search-container">
      <input
        className="search-input"
        type="text"
        placeholder="جستجو بین مخاطبین..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;