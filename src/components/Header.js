import React from 'react';
import Navigation from './Navigation';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="container header-content">
        <a href="#" className="logo">🦁 ZooStore</a>
        <Navigation />
      </div>
    </header>
  );
}

export default Header;
