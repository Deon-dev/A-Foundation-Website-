import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from './components/NavBar'
import Home from './pages/Home'
import AboutUs from "./pages/AboutUs";
import Projects from "./pages/Projects";
import GetInvolved from "./pages/GetInvolved";
import NewsAndStories from "./pages/News";

import './App.css'

function App() {

  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/get-involved" element={<GetInvolved />} />
        <Route path="/news-and-stories" element={<NewsAndStories />} />
      </Routes>
    </Router>
  )
}



export default App
