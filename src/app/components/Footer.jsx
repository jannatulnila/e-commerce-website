import { Mail, MapPin, Phone,  } from 'lucide-react';
import React from 'react';
import { BsFacebook, BsInstagram, BsTwitter } from 'react-icons/bs';

export default function Footer() {
  return (
    <footer className="bg-indigo-100 z-50  text-gray-700 border-t-2 border-indigo-400 p-6 md:p-10">
      <div className="max-w-7xl mx-auto flex flex-col gap-8 md:flex-row md:justify-between">

        {/* Logo & About */}
        <div className="flex flex-col gap-2 max-w-sm">
          <img src="/logo.png" alt="shopnest-logo" className="h-10 w-20" />
          <p className="text-sm text-gray-600">
            ShopNest is your one-stop destination for quality products at great prices. 
            Trusted by thousands across Bangladesh.
          </p>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col gap-2">
          <h3 className="font-semibold text-gray-800 mb-1">Contact</h3>
          <div className="flex gap-2 items-center text-sm">
            <Phone size={16} className="text-blue-500" />
            <span>+99 244 123677</span>
          </div>
          <div className="flex gap-2 items-center text-sm">
            <Mail size={16} className="text-blue-500" />
            <span>shop.nest99@gmail.com</span>
          </div>
          <div className="flex gap-2 items-center text-sm">
            <MapPin size={16} className="text-blue-500" />
            <span>Dhaka, Bangladesh</span>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-2">
          <h3 className="font-semibold text-gray-800 mb-1">Quick Links</h3>
          <a href="/" className="hover:text-indigo-600 text-sm">Home</a>
          <a href="/products" className="hover:text-indigo-600 text-sm">Products</a>
          <a href="/about" className="hover:text-indigo-600 text-sm">About Us</a>
          <a href="/contact" className="hover:text-indigo-600 text-sm">Contact</a>
        </div>

        {/* Social Media */}
        <div className="flex flex-col gap-2">
          <h3 className="font-semibold text-gray-800 mb-1">Follow Us</h3>
          <div className="flex gap-3">
            <a href="#" className="text-blue-600 hover:text-blue-800"><BsFacebook size={18} /></a>
            <a href="#" className="text-pink-500 hover:text-pink-700"><BsInstagram size={18} /></a>
            <a href="#" className="text-sky-500 hover:text-sky-700"><BsTwitter size={18} /></a>
          </div>
        </div>

      </div>

      {/* Divider */}
      <div className="mt-8 border-t border-indigo-400 pt-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} ShopNest. All rights reserved.
      </div>
    </footer>
  );
}
