import { Menu, X, Download, ExternalLink } from 'lucide-react';
import { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 glass shadow-professional z-50 border-b border-slate-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="text-xl font-bold text-white tracking-tight">
            Ambreen Abro
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-slate-300 hover:text-primary-400 transition-professional font-medium relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary-500 to-secondary-500 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <a 
              href="https://www.jobseeker.com/d/68QmzXxuaC4OCpE37NXdP8/view" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-2.5 border-2 border-primary-500 text-primary-400 rounded-xl hover:bg-primary-900/30 transition-professional font-medium shadow-sm hover:shadow-md"
            >
              <Download className="w-4 h-4 mr-2" />
              Download CV
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-slate-700/50 transition-professional"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6 text-slate-300" /> : <Menu className="w-6 h-6 text-slate-300" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-700/50">
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-slate-300 hover:text-primary-400 transition-professional font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <a 
                href="https://www.jobseeker.com/d/68QmzXxuaC4OCpE37NXdP8/view" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-2.5 border-2 border-primary-500 text-primary-400 rounded-xl hover:bg-primary-900/30 transition-professional font-medium w-fit"
              >
                <Download className="w-4 h-4 mr-2" />
                Download CV
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;