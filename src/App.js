import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useParams } from 'react-router-dom';
import { books } from './booksData';
import './App.css';

const Home = () => {
  return (
    <div className="books-grid">
      {books.map((book) => (
        <Link to={`/book/${book.id}`} key={book.id} className="book-card">
          <img src={`/images/${book.image}`} alt={book.title} className="book-img" />
          <h3>{book.title}</h3>
        </Link>
      ))}
    </div>
  );
};

const BookDetails = () => {
  const { id } = useParams();
  const book = books.find((b) => b.id === parseInt(id));

  if (!book) return <h2 style={{textAlign: "center"}}>الكتاب غير موجود</h2>;

  return (
    <div className="details-container">
      <Link to="/" className="back-btn">← العودة للرئيسية</Link>
      <img src={`/images/${book.image}`} alt={book.title} className="details-img" />
      <h2>{book.title}</h2>
      <p style={{ lineHeight: "1.8", fontSize: "18px" }}>{book.desc}</p>
    </div>
  );
};

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    document.body.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <Router>
      <div>
        <header className="header">
          <center></center><h1>كتبى</h1><center/>
          <button className="toggle-btn" onClick={toggleTheme}>
            {isDarkMode ? 'الوضع الفاتح ☀️' : 'الوضع الداكن 🌙'}
          </button>
        </header>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/book/:id" element={<BookDetails />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;