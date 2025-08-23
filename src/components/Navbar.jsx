import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import mainIcon from '../assets/mainIcon.png';
;
import '../styles/App.css';
import '../styles/index.css';
import '../styles/Navbar.css';

function Navbar() {
  const [userEmail, setUserEmail] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const emailFromStorage = localStorage.getItem("email");
    if (emailFromStorage) {
      setUserEmail(emailFromStorage);
    }
  }, []);

  const logout = () => {
    localStorage.removeItem("email");
    localStorage.removeItem("bearer");
    localStorage.removeItem("refresh");
    setUserEmail(null);
    navigate("/");
  };

  return (
    <header>
      <div className="main-icon-container">
        <img src={mainIcon} alt="App Logo" className="main-icon" />
      </div>

      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/movies">Movies</Link></li>

          {userEmail ? (
            <>
              <li className="user-email">{userEmail}</li>
              <li>
                <button onClick={logout} className="logout-btn">Logout</button>
              </li>
            </>
          ) : (
            <>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/register">Register</Link></li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;