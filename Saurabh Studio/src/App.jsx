import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Home from './Pages/Home';
// import Photography from './Pages/Home';
import Films from './Pages/Films';
import Editorial from './Pages/Editorial';
import Blogs from './Pages/Blogs';
import Contact from './Pages/Contact';
import FAQs from './Pages/FAQs';
import React from 'react';
import WeddingsPage from './Pages/WeddingsPage';
import WeddingDetailPage from './Pages/WeddingDetailPage';
import './App.css'; 
import Footer from './Components/Footer';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/" element={<Photography />} /> */}
        <Route path="/films" element={<Films />} />
        <Route path="/editorial" element={<Editorial />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faqs" element={<FAQs />} />
        <Route path="/weddings" element={<WeddingsPage />} />
        <Route path="/weddings/:weddingId" element={<WeddingDetailPage />} />

      </Routes>
      <Footer />
    </Router>
  );
}

export default App;






