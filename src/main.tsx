import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';

import './App.css'
import App from './App.tsx';
import Home from './pages/home.tsx';

import Blog from './pages/blog.tsx';
import BlogDetail from './pages/blogDetail.tsx';
import About from './pages/about.tsx';
import Products from './pages/products.tsx';
import ProductDetail from './pages/productDetail.tsx';
import Contact from './pages/contact.tsx';


ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<Home />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:id" element={<BlogDetail />} />
          <Route path="about" element={<About />} />
          <Route path="products" element={<Products />} />
          <Route path="products/:id" element={<ProductDetail />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);