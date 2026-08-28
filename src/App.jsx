import { useEffect, useState } from "react";
import "./App.css";

function App() {
    const [books, setBooks] = useState([]);

    useEffect(() => {
        const apiKey = import.meta.env.VITE_API_KEY;

        fetch(
            `https://api.nytimes.com/svc/books/v3/lists/current/hardcover-fiction.json?api-key=${apiKey}`,
        )
            .then((res) => res.json())
            .then((data) => {
                setBooks(data.results.books.slice(0, 3));
            });
    }, []);

    return (
        <div className="container">
            <h1>NYT Bestsellers</h1>
            <ul className="book-list">
                {books.map((book) => (
                    <li key={book.primary_isbn10} className="book-card">
                        <img src={book.book_image} alt={book.title} />
                        <div className="book-info">
                            <h2>{book.title}</h2>
                            <p className="author">By {book.author}</p>
                            <p className="description">{book.description}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default App;
