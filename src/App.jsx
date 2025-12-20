import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import HomePage from "./pages/HomePage/HomePage";
import CartPage from './pages/CartPage/CartPage';
import NewArrivals from './pages/NewArrivals/NewArrivals';
import AboutPage from './pages/About/About';
import CategoryPage from './pages/Category/CategoryPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            {/* Home Page */}
            <Route path="/" element={<HomePage />} />
            
            {/* Cart Page */}
            <Route path="/cart" element={<CartPage />} />
            
            {/* New Arrivals Page */}
            <Route path="/new" element={<NewArrivals />} />
            
            {/* About Page */}
            <Route path="/about" element={<AboutPage />} />
            
            {/* Specific Category Routes - Put these BEFORE the dynamic route */}
            <Route path="/category/men" element={<CategoryPage category="men" />} />
            <Route path="/category/women" element={<CategoryPage category="women" />} />
            <Route path="/category/electronics" element={<CategoryPage category="electronics" />} />
            <Route path="/category/home" element={<CategoryPage category="home" />} />
            <Route path="/category/beauty" element={<CategoryPage category="beauty" />} />
            <Route path="/category/shoes" element={<CategoryPage category="shoes" />} />
            <Route path="/category/accessories" element={<CategoryPage category="accessories" />} />
            <Route path="/category/sports" element={<CategoryPage category="sports" />} />
            
            {/* Dynamic Category Route - MUST BE LAST */}
            <Route path="/category/:categorySlug" element={<CategoryPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;