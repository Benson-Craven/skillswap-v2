// src/components/common/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Heart, 
  MapPin, 
  Mail, 
  Phone, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin,
  Users,
  BookOpen,
  MessageSquare,
  Shield
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                SkillSwap
              </span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Connecting communities through skill sharing. Learn something new, teach what you love, 
              and build meaningful relationships with your neighbors.
            </p>
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <MapPin className="w-4 h-4" />
              <span>Building stronger communities worldwide</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white border-b border-indigo-500/30 pb-2">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                { label: 'Explore Skills', path: '/skills', icon: BookOpen },
                { label: 'Find Community', path: '/community', icon: Users },
                { label: 'My Swaps', path: '/swaps', icon: MessageSquare },
                { label: 'Dashboard', path: '/dashboard', icon: Users }
              ].map(({ label, path, icon: Icon }) => (
                <li key={path}>
                  <Link 
                    to={path} 
                    className="flex items-center space-x-2 text-gray-300 hover:text-indigo-400 transition-colors duration-200 text-sm group"
                  >
                    <Icon className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
                    <span>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Legal */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white border-b border-purple-500/30 pb-2">
              Support
            </h3>
            <ul className="space-y-2">
              {[
                { label: 'Help Center', path: '/help' },
                { label: 'Safety Guidelines', path: '/safety' },
                { label: 'Community Rules', path: '/rules' },
                { label: 'Contact Us', path: '/contact' },
                { label: 'Privacy Policy', path: '/privacy' },
                { label: 'Terms of Service', path: '/terms' }
              ].map(({ label, path }) => (
                <li key={path}>
                  <Link 
                    to={path} 
                    className="text-gray-300 hover:text-purple-400 transition-colors duration-200 text-sm"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white border-b border-green-500/30 pb-2">
              Get in Touch
            </h3>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-gray-300 text-sm">
                <Mail className="w-4 h-4 text-green-400" />
                <span>hello@skillswaphub.com</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300 text-sm">
                <Phone className="w-4 h-4 text-green-400" />
                <span>+1 (555) 123-SWAP</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-gray-200">Follow Us</h4>
              <div className="flex space-x-3">
                {[
                  { icon: Facebook, href: '#', color: 'hover:text-blue-400' },
                  { icon: Twitter, href: '#', color: 'hover:text-sky-400' },
                  { icon: Instagram, href: '#', color: 'hover:text-pink-400' },
                  { icon: Linkedin, href: '#', color: 'hover:text-blue-500' }
                ].map(({ icon: Icon, href, color }, index) => (
                  <a
                    key={index}
                    href={href}
                    className={`text-gray-400 ${color} transition-colors duration-200 hover:scale-110 transform`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-gray-200">Stay Updated</h4>
              <div className="flex space-x-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
                <button className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-medium rounded-lg hover:from-indigo-600 hover:to-purple-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-700">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="flex items-center space-x-4 text-sm text-gray-400">
              <span>© {currentYear} SkillSwap Hub. All rights reserved.</span>
              <div className="flex items-center space-x-1">
                <span>Made with</span>
                <Heart className="w-4 h-4 text-red-500 animate-pulse" />
                <span>for community building</span>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center space-x-4 text-sm text-gray-400">
              <div className="flex items-center space-x-1">
                <Shield className="w-4 h-4 text-green-500" />
                <span>Safe & Secure</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users className="w-4 h-4 text-blue-500" />
                <span>Community Verified</span>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-4 pt-4 border-t border-slate-800 text-center">
            <p className="text-xs text-gray-500 max-w-2xl mx-auto">
              SkillSwap Hub is a platform designed to foster community connections through skill sharing. 
              Always meet in public places and follow our safety guidelines when participating in skill exchanges.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;