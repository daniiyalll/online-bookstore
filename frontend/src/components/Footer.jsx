
function Footer() {
  return (
    <footer className="site-footer">

      <div className="footer-main">

        <div className="footer-brand">
          <h2>📚 BookNest</h2>
          <p>
            Discover your next favorite book.
            Explore stories, knowledge and imagination
            all in one place.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/books">Browse Books</a>
          <a href="/orders">My Orders</a>
          <a href="/login">Login</a>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>✉️ support@onlinebookstore.com</p>
          <p>📚 Your reading journey starts here.</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 BookNest. All rights reserved.
        </p>

        <p>Made with ❤️ for book lovers</p>
      </div>

    </footer>
  );
}

export default Footer;
