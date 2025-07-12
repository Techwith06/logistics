import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Home from "./components/home";
import Shop from "./components/shop";
import Contact from "./components/contactUs";
import Cart from "./components/cart";
import Footer from "./components/footer"; // ✅ Import your Footer component
import { CartProvider } from "./components/cartContext";

function App() {
  return (
    <CartProvider>
      <Router>
        <Navbar />
        <Cart /> {/* Sticky cart visible on every page */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer /> {/* ✅ Footer shown on every page */}
      </Router>
    </CartProvider>
  );
}

export default App;
