import React from 'react';
import '../styles/Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <p>
          &copy; {currentYear} Kampüs Film Kulübü | Xedice Abbasova
        </p>
        <p>
          Powered by <a href="https://www.tvmaze.com/" target="_blank" rel="noopener noreferrer">
            TVMaze API
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
