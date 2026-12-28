import { useState } from "react";

// Admin-only form to add a new book. The backend also enforces this:
// POST /api/books requires a logged-in admin (isAuthenticated + isAdmin).
function AddBookForm({ onBookAdded }) {
    const [form, setForm] = useState({
        title: "",
        author: "",
        category: "Urdu Novels",
        price: "",
        stock: "",
    });
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (event) => {
        setForm({ ...form, [event.target.name]: event.target.value });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setMessage("");
        setError("");

        const price = Number(form.price);
        const stock = Number(form.stock);

        if (!form.title.trim() || !form.author.trim() || !form.category.trim()) {
            setError("Title, author and category are required.");
            return;
        }
        if (!Number.isFinite(price) || price <= 0) {
            setError("Price must be a number greater than 0.");
            return;
        }
        if (!Number.isInteger(stock) || stock < 0) {
            setError("Stock must be a whole number (0 or more).");
            return;
        }

        try {
            setSubmitting(true);

            const response = await fetch("http://localhost:5000/api/books", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({
                    title: form.title.trim(),
                    author: form.author.trim(),
                    category: form.category.trim(),
                    price,
                    stock,
                }),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Could not add the book");
            }

            setMessage(`"${result.data.title}" added to BookFlix.`);
            setForm({
                title: "",
                author: "",
                category: "Urdu Novels",
                price: "",
                stock: "",
            });

            if (onBookAdded) {
                onBookAdded(result.data);
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <section className="add-book-panel">
            <div className="add-book-head">
                <div>
                    <p className="page-kicker">Admin Panel</p>
                    <h2>Add a New Book</h2>
                    <p>Only administrators can add books to the catalogue.</p>
                </div>
                <span className="admin-badge">Admin authority</span>
            </div>

            <form className="add-book-form" onSubmit={handleSubmit}>
                <label>
                    Title
                    <input
                        name="title"
                        value={form.title}
                        onChange={handleChange}
                        placeholder="e.g. Raja Gidh"
                        required
                    />
                </label>

                <label>
                    Author
                    <input
                        name="author"
                        value={form.author}
                        onChange={handleChange}
                        placeholder="e.g. Bano Qudsia"
                        required
                    />
                </label>

                <label>
                    Category
                    <select
                        name="category"
                        value={form.category}
                        onChange={handleChange}
                    >
                        <option>Urdu Novels</option>
                        <option>Fiction &amp; Fantasy</option>
                        <option>Mystery &amp; Thriller</option>
                        <option>Romance &amp; Classics</option>
                        <option>Other</option>
                    </select>
                </label>

                <label>
                    Price (Rs.)
                    <input
                        name="price"
                        type="number"
                        min="1"
                        step="0.01"
                        value={form.price}
                        onChange={handleChange}
                        placeholder="1500"
                        required
                    />
                </label>

                <label>
                    Stock
                    <input
                        name="stock"
                        type="number"
                        min="0"
                        step="1"
                        value={form.stock}
                        onChange={handleChange}
                        placeholder="10"
                        required
                    />
                </label>

                <button
                    type="submit"
                    className="btn-primary add-book-button"
                    disabled={submitting}
                >
                    {submitting ? "Adding..." : "+ Add Book"}
                </button>
            </form>

            {message && <p className="add-book-success">{message}</p>}
            {error && <p className="add-book-error">{error}</p>}
        </section>
    );
}

export default AddBookForm;
