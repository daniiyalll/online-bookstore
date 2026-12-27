function SearchBar({ searchTerm, setSearchTerm }) {
    return (
        <div className="search-bar">
            <label htmlFor="book-search">Search the catalogue</label>
            <span className="search-icon">⌕</span>
            <input
                id="book-search"
                type="text"
                placeholder="Search books by title..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
    );
}

export default SearchBar;
