
import { useState } from "react";

import Navbar from "../components/Navbar";
import BookList from "../components/BookList";
import SearchBar from "../components/SearchBar";
import OrderForm from "../components/OrderForm";
import Footer from "../components/Footer";

function Bookstore() {

  const [books] = useState([
    {
      id: 1,
      title: "Python Programming",
      author: "John Smith",
      category: "Programming",
      price: 1200
    },
    {
      id: 2,
      title: "Machine Learning",
      author: "Tom Mitchell",
      category: "AI",
      price: 2200
    },
    {
      id: 3,
      title: "Web Development",
      author: "David Miller",
      category: "Web",
      price: 1500
    }
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOrder = (orderDetails) => {
    alert(
      "Order placed successfully for " +
      orderDetails.customerName
    );
    console.log("Order Details:", orderDetails);
  };

  return (
    <div>
      <Navbar />

      <h1>Welcome to Online Bookstore</h1>

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <BookList books={filteredBooks} />

      <OrderForm
        book={books[0]}
        onSubmit={handleOrder}
      />

      <Footer />
    </div>
  );
}

export default Bookstore;
