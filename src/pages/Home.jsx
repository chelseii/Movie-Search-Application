import React, { useEffect, useState } from 'react';
import '../styles/Home.css';
import '../styles/App.css';


import Ghibli1 from '../assets/ghibli1.jpg';
import Ghibli2 from '../assets/ghibli2.jpg';
import Ghibli3 from '../assets/ghibli3.jpg';

function Home() {
  const images = [Ghibli1, Ghibli2, Ghibli3];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
  
      const timeout = setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
        setFade(true); 
      }, 1500); 
      return () => clearTimeout(timeout);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home-hero">
      <img
        src={images[currentIndex]}
        alt="Home Hero"
        className={`home-image ${fade ? 'fade-in' : 'fade-out'}`}
      />
      <div className="hero-text">
        <h1>Welcome to Movie Search!</h1>
        <p>Find all your favorite movies here!</p>
      </div>
    </div>
  );
}

export default Home;