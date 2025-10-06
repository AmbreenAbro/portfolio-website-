import { ChevronDown, ExternalLink, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-primary-500/20 to-secondary-500/20 rounded-full blur-3xl animate-float"></div>
        <div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-accent-500/20 to-primary-500/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: '1s' }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto text-center">
        <div className="animate-fade-in-up">
          <div className="mb-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl mb-6 shadow-professional">
              <span className="text-2xl">👋</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mt-4 tracking-tight">
              Hi, I'm <span className="text-gradient-primary">Ambreen Abro</span>
            </h1>
          </div>

          <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-4xl mx-auto leading-relaxed font-medium">
            Final-Year Computer Systems Engineering Student | Web Developer | UI/UX & Graphic Designer | AI & Data Analytics
          </p>

          <p className="text-lg text-slate-400 mb-12 max-w-3xl mx-auto leading-relaxed">
            I specialize in building user-friendly web solutions, creative UI/UX designs, and impactful graphics. With 4+ years of experience in programming and design, I create functional websites, modern posters, and data-driven solutions that make an impact.
          </p>

          {/* ✅ Updated button section */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <a
              href="https://www.behance.net/Ambreen"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary-600 to-secondary-600 text-white rounded-xl hover:from-primary-700 hover:to-secondary-700 transition-professional shadow-professional hover:shadow-professional-lg transform hover:-translate-y-2 font-medium"
            >
              <ExternalLink className="w-5 h-5 mr-2" />
              View My Work
            </a>

            <a
              href="https://www.jobseeker.com/d/68QmzXxuaC4OCpE37NXdP8/view"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 border-2 border-primary-500 text-primary-400 rounded-xl hover:bg-primary-900/30 transition-professional shadow-sm hover:shadow-md font-medium"
            >
              <Download className="w-5 h-5 mr-2" />
              Download CV
            </a>
          </div>
        </div>

        <div className="animate-bounce relative z-10">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-slate-800/80 backdrop-blur-sm rounded-full shadow-professional cursor-pointer hover:bg-slate-700 transition-professional">
            <ChevronDown className="w-6 h-6 text-slate-300 hover:text-primary-400 transition-professional" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
