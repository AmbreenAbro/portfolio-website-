import { Heart, Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-slate-950 to-slate-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 tracking-tight">Ambreen Abro</h3>
            <p className="text-slate-300 mb-6 leading-relaxed">
              Computer Systems Engineering student passionate about creating impactful digital solutions through code and design.
            </p>
            <div className="flex space-x-4">
              <a href="mailto:ambreenabro@gmail.com" className="w-10 h-10 bg-slate-800/50 rounded-xl flex items-center justify-center text-slate-300 hover:text-white hover:bg-primary-600 transition-professional">
                <Mail className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800/50 rounded-xl flex items-center justify-center text-slate-300 hover:text-white hover:bg-secondary-600 transition-professional">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800/50 rounded-xl flex items-center justify-center text-slate-300 hover:text-white hover:bg-accent-600 transition-professional">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 tracking-tight">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-slate-300 hover:text-white transition-professional">Home</a></li>
              <li><a href="#about" className="text-slate-300 hover:text-white transition-professional">About</a></li>
              <li><a href="#skills" className="text-slate-300 hover:text-white transition-professional">Skills</a></li>
              <li><a href="#projects" className="text-slate-300 hover:text-white transition-professional">Projects</a></li>
              <li><a href="#experience" className="text-slate-300 hover:text-white transition-professional">Experience</a></li>
              <li><a href="#contact" className="text-slate-300 hover:text-white transition-professional">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 tracking-tight">Services</h4>
            <ul className="space-y-2">
              <li className="text-slate-300">Web Development</li>
              <li className="text-slate-300">UI/UX Design</li>
              <li className="text-slate-300">Graphic Design</li>
              <li className="text-slate-300">Python Development</li>
              <li className="text-slate-300">AI Solutions</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-12 pt-8 text-center">
          <p className="text-slate-300 flex items-center justify-center mb-2">
            Made with <Heart className="w-4 h-4 text-error-500 mx-1 animate-pulse" /> by Ambreen Abro
          </p>
          <p className="text-slate-400 text-sm">
            © 2025 Ambreen Abro. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;