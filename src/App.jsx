import React from "react";
import { Link, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Agence from "./pages/Agence";
import Projects from "./pages/Projects";
import Navbar from "./components/Navigation/Navbar";
import FullscreenNav from "./components/Navigation/FullscreenNav";
import SmoothScroll from "./components/SmoothScroll";

const App = () => {


  return (
    <div className="text-white">
       <SmoothScroll />
     <Navbar/>
<FullscreenNav/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Agence" element={<Agence />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>
    </div>
  );
};

export default App;
