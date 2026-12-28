import { useNavigate } from "react-router-dom";

const FEATURED_COVERS = [
    { src: "/covers/python-programming.svg", title: "Python Programming" },
    { src: "/covers/artificial-intelligence.svg", title: "Artificial Intelligence" },
    { src: "/covers/database-systems.svg", title: "Database Systems" },
    { src: "/covers/web-development.svg", title: "Web Development" },
    { src: "/covers/java-fundamentals.svg", title: "Java Fundamentals" },
];

function Home() {
    const navigate = useNavigate();

    return (
        <div className="home-page">
            <section className="home-hero premium-hero">
                <div className="hero-copy">
                    <p className="page-kicker">The Reading Room</p>
                    <h1>Find the book your next semester needs.</h1>
                    <p>
                        Programming, databases, artificial intelligence and web
                        development — a focused, premium catalogue for computer
                        science students, with covers, stock and prices kept
                        up to date.
                    </p>
                    <div className="hero-actions">
                        <button
                            className="btn-primary"
                            onClick={() => navigate("/books")}
                        >
                            Browse the Shelves
                        </button>
                        <button
                            className="btn-ghost"
                            onClick={() => navigate("/orders")}
                        >
                            My Orders
                        </button>
                    </div>
                    <div className="hero-stats">
                        <div>
                            <strong>5+</strong>
                            <span>Curated titles</span>
                        </div>
                        <div>
                            <strong>4</strong>
                            <span>Subject shelves</span>
                        </div>
                        <div>
                            <strong>Live</strong>
                            <span>Stock &amp; prices</span>
                        </div>
                    </div>
                </div>

                <div className="hero-covers" aria-hidden="true">
                    {FEATURED_COVERS.map((cover, index) => (
                        <img
                            key={cover.src}
                            src={cover.src}
                            alt=""
                            className={`hero-cover hero-cover-${index + 1}`}
                        />
                    ))}
                </div>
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
