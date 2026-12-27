import { useNavigate } from "react-router-dom";

function Home() {
    const navigate = useNavigate();

    return (
        <div className="home-page">
            <section className="home-hero">
                <p className="page-kicker">The Reading Room</p>
                <h1>Find the book your next semester needs.</h1>
                <p>
                    Programming, databases, artificial intelligence and web
                    development — a focused catalogue for computer science
                    students, with stock and prices kept up to date.
                </p>
                <button className="btn-primary" onClick={() => navigate("/books")}>
                    Browse the Shelves
                </button>
            </section>

            <section className="home-shelves">
                <article className="shelf-card">
                    <h3>Programming</h3>
                    <p>Language fundamentals and problem-solving, from Python to Java.</p>
                </article>
                <article className="shelf-card">
                    <h3>Databases &amp; AI</h3>
                    <p>Database systems and artificial intelligence, explained properly.</p>
                </article>
                <article className="shelf-card">
                    <h3>Web Development</h3>
                    <p>Build for the browser with modern tools and clean practice.</p>
                </article>
            </section>
        </div>
    );
}

export default Home;
