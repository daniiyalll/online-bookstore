function SearchBar({ searchTerm, setSearchTerm }) {
    return (
        <div className="search-bar">
            <span className="search-icon">⌕</span>
            <input
                id="book-search"
                type="text"
                placeholder="Search novels by title or author..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Search books"
            />
        </div>
    );
}

export default SearchBar;
