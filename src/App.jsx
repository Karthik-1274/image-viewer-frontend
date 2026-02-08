import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import GalleryLayout from "./layouts/GalleryLayout";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Pages WITH Navbar */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        {/* Pages WITHOUT Navbar */}
        <Route element={<GalleryLayout />}>
          <Route path="/gallery/:category" element={<Gallery />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
