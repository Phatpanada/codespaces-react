import './App.css';
import { useState, useEffect } from 'react';

function App() {
  const [book, setBook] = useState([]);

  // ดึงข้อมูลหนังสือ
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://miniature-happiness-4jw4xx47p956cj9x6-5001.app.github.dev/books");

        if (!response.ok) {
          throw new Error(`HTTP error: Status ${response.status}`);
        }

        const result = await response.json();
        setBook(result.books);

      } catch (err) {
        console.log(err.message);
      }
    };

    fetchData();
  }, []);

  // พื้นหลังขยับตามเมาส์
  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;

      document.documentElement.style.setProperty('--x', `${x}%`);
      document.documentElement.style.setProperty('--y', `${y}%`);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="App">
      <h1 className="main-title">
        💖 Welcome to Ebook 💖
      </h1>

      <div className="book-container">
        {book.map((b) => (
          <div className="book-card" key={b.id}>
            <img src={b.image_url} alt={b.title} />
            <h3>{b.title}</h3>
            <p className="author">{b.author}</p>
            <p className="price">฿{b.price}</p>
            <button className="buy-btn">Buy Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;