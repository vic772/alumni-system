import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/home";
import About from "./pages/about";
import Contact from "./pages/contact";
import Dashboard from "./pages/dashboard";
import Donation from "./pages/donation";
import Event from "./pages/event";
import Login from "./pages/login";
import Profile from "./pages/profile";
import Registration from "./pages/registration";
import Setting from "./pages/setting";

function App() {
  return (
    <BrowserRouter>
      <nav
        style={{
          padding: "15px",
          borderBottom: "1px solid #ccc",
          display: "flex",
          flexWrap: "wrap",
          gap: "15px",
        }}
      >
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/event">Events</Link>
        <Link to="/donation">Donate</Link>
        <Link to="/login">Login</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/registration">Registration</Link>
        <Link to="/setting">Setting</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/event" element={<Event />} />
        <Route path="/donation" element={<Donation />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/registration" element={<Registration />} />
        <Route path="/setting" element={<Setting />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
