
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Hero from './components/Hero.jsx';
import MainLayout from './components/MainLayout.jsx';
import HomePage from './components/HomePage.jsx';
import About from './components/About.jsx';
import ContactPage from './components/ContactPage.jsx';
import SignUpPage from './components/SignUpPage.jsx';
import CustomerConvenience from './components/CustomerConvenience';

function App() {
  return (
     <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
           <Route path="Hero" element={<Hero/>} />
          <Route path="convenience" element={<CustomerConvenience />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="SignUpPage" element={<SignUpPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;