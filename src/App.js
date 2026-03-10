import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import SignupForm from "./SignupForm";
import LoginForm from "./LoginForm";
import PostsClass from "./PostsClass";
import PostFunction from "./PostFunction";

import Home from "./pages/Home";
import About from "./pages/About";
import Movies from "./pages/Movies";
import MovieDetails from "./pages/MovieDetails";
import Contact from "./pages/Contact";

function App() {
  return (
    <Router>

      <nav style={{ display: "flex", gap: "20px", padding: "20px" }}>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/movies">Movies</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/tasks">Tasks 24 & 25</Link>
      </nav>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/movies" element={<Movies />} />

        <Route path="/movie/:id" element={<MovieDetails />} />

        <Route path="/contact" element={<Contact />} />

        <Route
          path="/tasks"
          element={
            <div style={{ padding: "20px" }}>
              <h1>React Tasks 24 & 25</h1>

              <h2>Task 24 - Forms</h2>
              <SignupForm />
              <LoginForm />

              <hr />

              <h2>Task 25 - API Data</h2>
              <PostsClass />
              <PostFunction />
            </div>
          }
        />

      </Routes>

    </Router>
  );
}

export default App;