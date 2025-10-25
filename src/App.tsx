 import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutMe from "./pages/AboutMe";
import Expr from "./pages/Expr";
import Recom from "./pages/Recom";
 

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
          {/* <Route path="/" element={<Home/>} /> */}
        <Route path="/" element={<Hero />} />
        <Route path="/about" element={<AboutMe />} />
        <Route path="/experience" element={<Expr />} />
        <Route path="/recommendation" element={<Recom />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
