import { Link } from 'react-router-dom';
import { Mail, Phone, Facebook, Twitter, Linkedin, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-100 py-12 border-t-2 border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Information */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-amber-400" style={{ fontFamily: 'Roboto, sans-serif' }}>
              Ayubowan Gifts Collection
            </h3>
           
            <p className="text-sm text-gray-300 mb-4">
              Ayubowan Gifts Collection has been the premier destination for authentic Sri Lankan products for over three decades. We make heritage affordable and pure
            </p>
            <div className="flex space-x-4 mt-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-amber-400 transition-colors">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-amber-400 transition-colors">
                <Twitter className="h-6 w-6" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-amber-400 transition-colors">
                <Linkedin className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-amber-400" style={{ fontFamily: 'Roboto, sans-serif' }}>
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm text-gray-300 hover:text-amber-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm text-gray-300 hover:text-amber-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-sm text-gray-300 hover:text-amber-400 transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-sm text-gray-300 hover:text-amber-400 transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-gray-300 hover:text-amber-400 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-amber-400" style={{ fontFamily: 'Roboto, sans-serif' }}>
              Product Categories
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/products" className="text-sm text-gray-300 hover:text-amber-400 transition-colors">
                  Premium Teas
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-sm text-gray-300 hover:text-amber-400 transition-colors">
                  Ceylon Spices
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-sm text-gray-300 hover:text-amber-400 transition-colors">
                  Handicrafts
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-sm text-gray-300 hover:text-amber-400 transition-colors">
                  Traditional Gifts
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-sm text-gray-300 hover:text-amber-400 transition-colors">
                  Cultural Treasures
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact and Newsletter */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-amber-400" style={{ fontFamily: 'Roboto, sans-serif' }}>
              Get in Touch
            </h3>
            <ul className="space-y-2 mb-4">
              <li className="flex items-center text-sm text-gray-300">
                <Mail className="h-5 w-5 mr-2 text-amber-400" />
                info@ayubowan.lk
              </li>
              <li className="flex items-center text-sm text-gray-300">
                <Phone className="h-5 w-5 mr-2 text-amber-400" />
                +94 11 234 5678
              </li>
              <li className="flex items-center text-sm text-gray-300">
                <MapPin className="h-5 w-5 mr-2 text-amber-400" />
                123 Galle Road, Colombo 03, Sri Lanka
              </li>
            </ul>
            
            <div className="mt-4 flex items-center">
              
              
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-gray-700 text-center">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} Ayubowan Gifts Collection. All rights reserved. | Established 1992
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;