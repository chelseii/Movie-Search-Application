## 🎬 Movie App

A client-side web application built with **React** and **Vite** that allows users to:

- Search movies by title and year (1990–2023).
- View detailed movie information (description, runtime, genres, box office, ratings, and cast/crew).
- View individual actor/crew profiles with role and filmography details.
- Register and log in to access protected routes.
- Navigate with a responsive design and clean UI.

## 🚀 Tech Stack
- **React (Vite)**
- **JavaScript**
- **CSS**
- **REST API integration**  
- **JWT Authentication**


## ˙⋆✮ Security Note

This project is a portfolio/demo app.
- For simplicity, it stores JWT tokens (bearer/refresh) in localStorage.
- In production, authentication should be handled with httpOnly cookies or routed through a secure backend API to prevent token theft via XSS attacks.
