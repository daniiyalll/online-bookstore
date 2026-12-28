// Book cover image with a designed fallback so every book — including
// books added later by the admin — always shows a proper cover.

const KNOWN_COVERS = {
    "python programming": "/covers/python-programming.svg",
    "java fundamentals": "/covers/java-fundamentals.svg",
    "database systems": "/covers/database-systems.svg",
    "artificial intelligence": "/covers/artificial-intelligence.svg",
    "web development": "/covers/web-development.svg",
};

const CATEGORY_THEMES = {
    programming: ["#0f3d33", "#1d7a5f", "#f2c14e"],
    database: ["#16324f", "#2f6f9f", "#9fd8e8"],
    ai: ["#2c2340", "#5b4a8a", "#c9a7eb"],
    web: ["#123332", "#1f7a72", "#ffb454"],
    default: ["#3a2e1e", "#8a6a3b", "#f2d492"],
};

function themeFor(book) {
    const key = String(book.category || "").trim().toLowerCase();
    return CATEGORY_THEMES[key] || CATEGORY_THEMES.default;
}

function BookCover({ book, className = "" }) {
    const known = KNOWN_COVERS[String(book.title || "").trim().toLowerCase()];

    if (known) {
        return (
            <img
                className={`book-cover-img ${className}`}
                src={known}
                alt={`${book.title} cover`}
                loading="lazy"
            />
        );
    }

    // Fallback cover generated from the book's own title/author/category.
    const [dark, light, accent] = themeFor(book);
    const initials = String(book.title || "?")
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word.charAt(0).toUpperCase())
        .join("");

    return (
        <div
            className={`book-cover-fallback ${className}`}
            style={{ background: `linear-gradient(150deg, ${light}, ${dark})` }}
            role="img"
            aria-label={`${book.title} cover`}
        >
            <span className="cover-fallback-category" style={{ color: accent }}>
                {book.category || "Book"}
            </span>
            <span className="cover-fallback-initials" style={{ color: accent }}>
                {initials}
            </span>
            <span className="cover-fallback-title">{book.title}</span>
            <span className="cover-fallback-author">{book.author}</span>
            <span className="cover-fallback-brand" style={{ color: accent }}>
                THE READING ROOM
            </span>
        </div>
    );
}

export default BookCover;
