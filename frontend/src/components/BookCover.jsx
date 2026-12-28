// Poster cover for every book, with a designed fallback so admin-added
// books also always show a proper cover.
import { metaFor } from "../data/bookMeta";

const CATEGORY_THEMES = {
    "urdu novels": ["#0b2e2a", "#1d7a5f", "#e8c476"],
    "fiction & fantasy": ["#1c0f33", "#5b3a9e", "#f2c14e"],
    "mystery & thriller": ["#101820", "#3a4a5e", "#e50914"],
    "romance & classics": ["#2e1420", "#8a4060", "#f0c8d8"],
    default: ["#1a1a1a", "#444444", "#e50914"],
};

function BookCover({ book, className = "" }) {
    const meta = metaFor(book);

    if (meta) {
        return (
            <img
                className={`book-cover-img ${className}`}
                src={meta.cover}
                alt={`${book.title} cover`}
                loading="lazy"
            />
        );
    }

    const key = String(book.category || "").trim().toLowerCase();
    const [dark, light, accent] =
        CATEGORY_THEMES[key] || CATEGORY_THEMES.default;
    const initials = String(book.title || "?")
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word.charAt(0).toUpperCase())
        .join("");

    return (
        <div
            className={`book-cover-fallback ${className}`}
            style={{ background: `linear-gradient(160deg, ${light}, ${dark})` }}
            role="img"
            aria-label={`${book.title} cover`}
        >
            <span className="cover-fallback-category" style={{ color: accent }}>
                {book.category || "Novel"}
            </span>
            <span className="cover-fallback-initials" style={{ color: accent }}>
                {initials}
            </span>
            <span className="cover-fallback-title">{book.title}</span>
            <span className="cover-fallback-author">{book.author}</span>
            <span className="cover-fallback-brand">BOOKFLIX</span>
        </div>
    );
}

export default BookCover;
