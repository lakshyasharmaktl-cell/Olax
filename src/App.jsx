import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Home from './Components/Home/Home';
import Market from './Components/Market.jsx';
import Footer from './Components/Footer.jsx'
import Sell from './Components/Sell.jsx';
import Watchlist from './Components/Watchlist.jsx';

export default function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/marketplace" element={<Market />} />
        <Route path="/sell" element={<Sell />} />
        <Route path="/wishlist" element={<Watchlist />} />
      </Routes>
      <Footer/>
    </div>
  );
}