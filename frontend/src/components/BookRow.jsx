import { useRef } from "react";
import BookCard from "./BookCard";

// Horizontal scrolling row with Netflix-style arrow buttons.
function BookRow({ title, books, isAdmin = false, onDelete, ranked = false }) {
    const trackRef = useRef(null);

    if (!books || books.length === 0) return null;

    const scrollBy = (direction) => {
        const track = trackRef.current;
        if (!track) return;
        track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: "smooth" });
    };

    return (
        <section className="book-row">
            <h2 className="row-title">{title}</h2>
            <div className="row-wrap">
                <button
                    type="button"
                    className="row-arrow left"
                    onClick={() => scrollBy(-1)}
                    aria-label={`Scroll ${title} left`}
                >
                    ‹
                </button>
                <div className="row-track" ref={trackRef}>
                    {books.map((book, index) => (
                        <BookCard
                            key={book.id}
                            book={book}
                            isAdmin={isAdmin}
                            onDelete={onDelete}
                            rank={ranked ? index + 1 : undefined}
                        />
                    ))}
                </div>
                <button
                    type="button"
                    className="row-arrow right"
                    onClick={() => scrollBy(1)}
                    aria-label={`Scroll ${title} right`}
                >
                    ›
                </button>
            </div>
        </section>
    );
}

export default BookRow;
