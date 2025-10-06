import { Users, Code, Award, Lightbulb } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Users className="w-6 h-6" />,
      title: "Team Collaboration",
      description: "Experienced in team collaboration and community projects",
      color: "primary"
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: "Full-Stack Development",
      description: "Skilled in full-stack web development, AI, and data analytics",
      color: "secondary"
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Certified Professional",
      description: "Certified in Google UI/UX Design, Graphic Design, Web Development, and AI",
      color: "accent"
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: "Creative Solutions",
      description: "Combines engineering knowledge with design expertise",
      color: "success"
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      primary: "bg-primary-100 text-primary-600 border-primary-200",
      secondary: "bg-secondary-100 text-secondary-600 border-secondary-200",
      accent: "bg-accent-100 text-accent-600 border-accent-200",
      success: "bg-success-100 text-success-600 border-success-200"
    };
    return colors[color as keyof typeof colors] || colors.primary;
  };

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-secondary-600 mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-slate-300 max-w-3xl mx-auto">
            Passionate about technology, design, and creating meaningful digital experiences
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-left">
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              I'm passionate about technology, design, and creativity. My journey combines engineering knowledge with design expertise to deliver both aesthetic and functional solutions.
            </p>
            
            <div className="space-y-6">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-start space-x-4 p-6 rounded-2xl hover:bg-slate-700/50 transition-professional shadow-sm hover:shadow-professional border border-slate-700/50">
                  <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${getColorClasses(item.color)}`}>
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-2">{item.title}</h3>
                    <p className="text-slate-300">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative animate-fade-in-right">
            <div className="bg-gradient-to-br from-primary-900/30 to-secondary-900/30 rounded-3xl p-8 shadow-professional">
              <div className="bg-slate-800/90 backdrop-blur-sm rounded-2xl p-8 shadow-sm border border-slate-700/50">
                <h3 className="text-xl font-bold text-white mb-6 tracking-tight">Quick Facts</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-medium">Education</span>
                    <span className="font-semibold text-white">Computer Systems Engineering</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-medium">Experience</span>
                    <span className="font-semibold text-white">4+ Years Programming</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-medium">Specialization</span>
                    <span className="font-semibold text-white">Full-Stack & Design</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-medium">Focus</span>
                    <span className="font-semibold text-white">AI & Data Analytics</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-accent-500/20 to-primary-500/20 rounded-full blur-xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-secondary-500/20 to-accent-500/20 rounded-full blur-xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;