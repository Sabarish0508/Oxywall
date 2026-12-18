import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Linkedin, Leaf, Send, CheckCircle2 } from 'lucide-react';

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-gray-950 text-gray-300 pt-16 pb-8 border-t border-emerald-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div>
            <div className="flex items-center space-x-2.5 mb-5">
              <div className="p-2 rounded-xl bg-emerald-900/60">
                <Leaf className="h-6 w-6 text-emerald-400" />
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">
                Oxy<span className="text-emerald-400">Wall</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400 mb-6">
              Empowering urban spaces across Delhi-NCR with sustainable vertical gardens. Fighting air pollution, one living wall at a time.
            </p>
            <div className="flex space-x-3">
              <a href="#/" aria-label="Facebook" className="p-2.5 bg-gray-900 border border-gray-800 rounded-xl hover:bg-emerald-600 hover:border-emerald-600 transition-colors"><Facebook className="h-4 w-4" /></a>
              <a href="#/" aria-label="Instagram" className="p-2.5 bg-gray-900 border border-gray-800 rounded-xl hover:bg-emerald-600 hover:border-emerald-600 transition-colors"><Instagram className="h-4 w-4" /></a>
              <a href="#/" aria-label="Twitter" className="p-2.5 bg-gray-900 border border-gray-800 rounded-xl hover:bg-emerald-600 hover:border-emerald-600 transition-colors"><Twitter className="h-4 w-4" /></a>
              <a href="#/" aria-label="LinkedIn" className="p-2.5 bg-gray-900 border border-gray-800 rounded-xl hover:bg-emerald-600 hover:border-emerald-600 transition-colors"><Linkedin className="h-4 w-4" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-5">Explore</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/about" className="hover:text-emerald-400 transition-colors">About Our Mission</Link></li>
              <li><Link to="/services" className="hover:text-emerald-400 transition-colors">Green Solutions</Link></li>
              <li><Link to="/projects" className="hover:text-emerald-400 transition-colors">Case Studies</Link></li>
              <li><Link to="/calculator" className="hover:text-emerald-400 transition-colors">Impact Calculator</Link></li>
              <li><Link to="/admin" className="hover:text-emerald-400 transition-colors">Admin Portal</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-5">Vertical Services</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/services" className="hover:text-emerald-400 transition-colors">Living Moss Walls</Link></li>
              <li><Link to="/services" className="hover:text-emerald-400 transition-colors">Artificial Moss Walls</Link></li>
              <li><Link to="/services" className="hover:text-emerald-400 transition-colors">Preserved Moss Walls</Link></li>
              <li><Link to="/services" className="hover:text-emerald-400 transition-colors">Designer Art Walls</Link></li>
              <li><Link to="/calculator" className="hover:text-emerald-400 transition-colors">Cost Calculator</Link></li>
            </ul>
          </div>

          {/* Contact & Updates */}
          <div>
            <h4 className="text-white font-bold mb-5">Get in Touch</h4>
            <ul className="space-y-3 text-sm mb-6">
              <li className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>Sector 12, Dwarka, New Delhi - 110075</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                <span>contact@oxywall.com</span>
              </li>
            </ul>

            {subscribed ? (
              <div className="flex items-center space-x-2 text-xs text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-3 py-2.5 rounded-xl">
                <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
                <span>Subscribed to monthly AQI & care tips!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex items-center bg-gray-900 border border-gray-800 rounded-xl p-1">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Eco care tips email..."
                  className="bg-transparent text-xs text-white px-3 py-2 w-full outline-none placeholder:text-gray-500"
                />
                <button
                  type="submit"
                  className="p-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition-colors"
                  aria-label="Subscribe"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-8 border-t border-gray-900 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500 gap-4">
          <p>&copy; {new Date().getFullYear()} OxyWall Sustainability Pvt. Ltd. All rights reserved.</p>
          <p>Engineered for cleaner urban air in Delhi-NCR.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
