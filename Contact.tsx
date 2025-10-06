import { Mail, Phone, Linkedin, MapPin, Send, Github, Palette } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">Get In Touch</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-secondary-600 mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-slate-300 max-w-3xl mx-auto">
            Let's connect and discuss how we can work together on your next project
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="animate-fade-in-left">
            <h3 className="text-2xl font-bold text-white mb-8 tracking-tight">Contact Information</h3>

            <div className="space-y-6">
              {/* Email */}
              <div className="flex items-center space-x-4 p-6 rounded-2xl hover:bg-slate-700/50 transition-professional shadow-sm hover:shadow-professional border border-slate-700/50">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Email</h4>
                  <a href="mailto:ambreenabro@gmail.com" className="text-primary-600 hover:text-primary-700 transition-professional">
                    ambreenabro@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center space-x-4 p-6 rounded-2xl hover:bg-slate-700/50 transition-professional shadow-sm hover:shadow-professional border border-slate-700/50">
                <div className="w-12 h-12 bg-success-100 rounded-xl flex items-center justify-center text-success-600">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Phone</h4>
                  <a href="tel:0336-3385654" className="text-success-600 hover:text-success-700 transition-professional">
                    0336-3385654
                  </a>
                </div>
              </div>

              {/* LinkedIn */}
              <div className="flex items-center space-x-4 p-6 rounded-2xl hover:bg-slate-700/50 transition-professional shadow-sm hover:shadow-professional border border-slate-700/50">
                <div className="w-12 h-12 bg-secondary-100 rounded-xl flex items-center justify-center text-secondary-600">
                  <Linkedin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">LinkedIn</h4>
                  <a
                    href="https://www.linkedin.com/in/ambreen-abro-221023242/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-secondary-600 hover:text-secondary-700 transition-professional"
                  >
                    Connect with me
                  </a>
                </div>
              </div>

              {/* GitHub */}
              <div className="flex items-center space-x-4 p-6 rounded-2xl hover:bg-slate-700/50 transition-professional shadow-sm hover:shadow-professional border border-slate-700/50">
                <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-700">
                  <Github className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">GitHub</h4>
                  <a
                    href="https://github.com/ambreenabro"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-white transition-professional"
                  >
                    View my work
                  </a>
                </div>
              </div>

              {/* Behance */}
              <div className="flex items-center space-x-4 p-6 rounded-2xl hover:bg-slate-700/50 transition-professional shadow-sm hover:shadow-professional border border-slate-700/50">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                  <Palette className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Behance</h4>
                  <a
                    href="https://www.behance.net/ambreenabro"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-600 transition-professional"
                  >
                    Explore my designs
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center space-x-4 p-6 rounded-2xl hover:bg-slate-700/50 transition-professional shadow-sm hover:shadow-professional border border-slate-700/50">
                <div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center text-accent-600">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Location</h4>
                  <span className="text-slate-300">Pakistan</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gradient-to-br from-primary-900/30 to-secondary-900/30 rounded-3xl p-8 shadow-professional animate-fade-in-right">
            <h3 className="text-2xl font-bold text-white mb-6 tracking-tight">Send a Message</h3>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-slate-300 mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    className="w-full px-4 py-3 border border-slate-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-professional bg-slate-800/80 backdrop-blur-sm text-white placeholder-slate-400"
                    placeholder="Your first name"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-slate-300 mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    className="w-full px-4 py-3 border border-slate-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-professional bg-slate-800/80 backdrop-blur-sm text-white placeholder-slate-400"
                    placeholder="Your last name"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 border border-slate-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-professional bg-slate-800/80 backdrop-blur-sm text-white placeholder-slate-400"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-slate-300 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  className="w-full px-4 py-3 border border-slate-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-professional bg-slate-800/80 backdrop-blur-sm text-white placeholder-slate-400"
                  placeholder="Project inquiry, collaboration, etc."
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 border border-slate-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-professional bg-slate-800/80 backdrop-blur-sm text-white placeholder-slate-400"
                  placeholder="Tell me about your project or inquiry..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-primary-600 to-secondary-600 text-white py-3 px-6 rounded-xl hover:from-primary-700 hover:to-secondary-700 transition-professional flex items-center justify-center space-x-2 font-medium shadow-professional hover:shadow-professional-lg transform hover:-translate-y-1"
              >
                <Send className="w-5 h-5" />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
