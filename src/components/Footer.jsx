import React from 'react';
import { FaPinterestP } from 'react-icons/fa';
import { ImInstagram } from 'react-icons/im';
import { SiFacebook } from 'react-icons/si';

const Footer = () => {
    return (
         <footer className="bg-black text-gray-300 px-8 py-12  w-full mx-auto">
        <div className="grid md:grid-cols-5 gap-8">
          <div>
            <h3 className="text-white font-semibold mb-2">
             🍃 Green Nest
            </h3>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-2">Quick Links</h4>

            <ul className="space-y-1 text-sm">
              <li>About</li>
              <li>Contact</li>
              <li>Privacy Policy</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-2">Services</h4>
            <ul className="space-y-1 text-sm">
              <li>Products & Services</li>
              <li>Customer Stories</li>
              <li>Download Apps</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-2">Social Media Icons</h4>
            <ul className="space-y-1 text-sm">
              <li> <ImInstagram /> Instagram</li>
              <li> <SiFacebook />Facebook</li>
              <li> <FaPinterestP/>Pinterest</li>
            </ul>
          </div>
        </div>
        <div className="text-left md:text-center text-gray-500 text-sm mt-8">
          © 2025 GreenNest.
          <br className="block md:hidden" /> All rights reserved.
        </div>
    </footer>
    );
};

export default Footer;