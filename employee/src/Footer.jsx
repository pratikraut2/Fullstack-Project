import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-gray-800 text-white fixed bottom-0 w-full">
      <div className="container mx-auto px-6 py-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-sm">&copy; 2025 Employee Portal. All rights reserved.</p>
          </div>
          
          <div className="flex space-x-6">
            <Link to="/about" className="text-sm hover:text-blue-400">
              About Us
            </Link>
            <Link to="/contact" className="text-sm hover:text-blue-400">
              Contact
            </Link>
            <Link to="/privacy" className="text-sm hover:text-blue-400">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-sm hover:text-blue-400">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;