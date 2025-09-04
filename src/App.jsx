import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

import Navigation from "./Components/Navigation";
import NetworkStatus from "./NetworkStatus";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// 🔹 Example Page Components
import Home from "./Pages/Home";
import Menu from "./Pages/Menu";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import Cart from "./Pages/Cart";
import Reservation from "./Pages/Reservation";
import Shop from "./Pages/Shop";
import Footer from "./Components/Footer";
import Payment from "./Pages/Payment"
export default function App() {
  return (
    <Router>
      <section>
        <NetworkStatus />
        <Navigation />

        {/* Main content area */}
        <main className="">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />

            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/reservations" element={<Reservation />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/signup" element={<Signup/>}/>
            <Route path="/login" element={<Login/>}/>
            <Route path="/payment" element={<Payment/>}/>

            {/* fallback for unknown paths */}
            <Route path="*" element={<h1>404 - Page Not Found</h1>} />
          </Routes>
        </main>
        <Footer />
      </section>
    </Router>
  );
}
