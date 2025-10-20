import React from "react";
import FacebookIcon from "./Icons/FacebookIcon";
import InstagramIcon from "./Icons/InstagramIcon";
import TwitterIcon from "./Icons/TwitterIcon";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container mx-auto px-6 text-center">
        <h3 className="text-2xl font-semibold mb-4 font-serif">
          The Sweet Loaf Bakery
        </h3>
        <div className="flex justify-center space-x-6 mb-4">
          <a href="#" className="hover:text-pink-400 transition">
            <FacebookIcon />
          </a>
          <a href="#" className="hover:text-pink-400 transition">
            <InstagramIcon />
          </a>
          <a href="#" className="hover:text-pink-400 transition">
            <TwitterIcon />
          </a>
        </div>
        <p className="text-gray-400 text-sm">
          © {new Date().getFullYear()} The Sweet Loaf. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
