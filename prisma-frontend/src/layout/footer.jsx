import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-hotel-footer pt-16 pb-12 px-8 mt-20 border-t border-gray-200">
      <div className="max-w-6xl mx-auto">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 md:gap-0">
          
          <div className="flex items-center gap-4">
            <img 
              src="/image/logo.png" 
              alt="Baaraka Syariah Hotel Logo" 
              className="h-16 w-16 rounded-full object-cover"
            />
            <h2 className="font-ivy text-[1.3rem] text-white leading-tight font-medium">
              Baaraka Syariah <br /> Hotel
            </h2>
          </div>

          <div className="md:w-1/2">
            <p className="font-ivy text-[1.35rem] text-white leading-snug">
              Find the pleasure of Pekanbaru city with stay at Baaraka Syariah Hotel
            </p>
          </div>

        </div>

        <div className="mt-20"></div>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 md:gap-0">
          
          <p className="font-ivy text-sm text-white">
            Copyright 2026, Baaraka Syariah Hotel Pekanbaru
          </p>

          <ul className="flex flex-wrap items-center gap-8 font-inter text-[14px] text-white">
            <li>
              <Link to="/" className="hover:text-hotel-orange transition-colors">Home</Link>
            </li>
            <li>
              <Link to="/rooms" className="hover:text-hotel-orange transition-colors">Rooms</Link>
            </li>
            <li>
              <Link to="/facilities" className="hover:text-hotel-orange transition-colors">Facilities</Link>
            </li>
            <li>
              <Link to="/meeting" className="hover:text-hotel-orange transition-colors">Meeting</Link>
            </li>
            <li>
              <Link to="/promotion" className="hover:text-hotel-orange transition-colors">Promotion</Link>
            </li>
          </ul>

        </div>

      </div>
    </footer>
  );
};

export default Footer;