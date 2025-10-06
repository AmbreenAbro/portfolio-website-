import { Award, ExternalLink } from 'lucide-react';

const Certifications = () => {
  const certifications = [
    {
      title: "Google UI/UX Design",
      issuer: "Google",
      category: "Design",
      color: "blue"
    },
    {
      title: "Graphic Design",
      issuer: "DigiSkills, Printifyz, E-Pro Trainers",
      category: "Design",
      color: "purple"
    },
    {
      title: "Web Development",
      issuer: "NTFP",
      category: "Development",
      color: "teal"
    },
    {
      title: "Google IT Support",
      issuer: "Google",
      category: "Technology",
      color: "green"
    },
    {
      title: "C++ Programming",
      issuer: "Great Learning",
      category: "Programming",
      color: "orange"
    },
    {
      title: "AI Basics to Advanced",
      issuer: "TSOLERA Pvt Ltd.",
      category: "AI/ML",
      color: "pink"
    },
    {
      title: "Generative AI Application Developer",
      issuer: "PEC",
      category: "AI/ML",
      color: "indigo"
    },
    {
      title: "Postman API Fundamentals",
      issuer: "Postman",
      category: "Development",
      color: "red"
    },
    {
      title: "Get Started with Figma",
      issuer: "Figma",
      category: "Design",
      color: "cyan"
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: "bg-blue-100 text-blue-600 border-blue-200",
      purple: "bg-purple-100 text-purple-600 border-purple-200",
      teal: "bg-teal-100 text-teal-600 border-teal-200",
      green: "bg-green-100 text-green-600 border-green-200",
      orange: "bg-orange-100 text-orange-600 border-orange-200",
      pink: "bg-pink-100 text-pink-600 border-pink-200",
      indigo: "bg-indigo-100 text-indigo-600 border-indigo-200",
      red: "bg-red-100 text-red-600 border-red-200",
      cyan: "bg-cyan-100 text-cyan-600 border-cyan-200"
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <section className="py-20 bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Certifications & Training</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-secondary-600 mx-auto"></div>
          <p className="mt-6 text-lg text-slate-300 max-w-3xl mx-auto">
            Continuous learning and professional development across various domains
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <div key={index} className="bg-slate-700/50 border border-slate-600 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getColorClasses(cert.color)}`}>
                  <Award className="w-6 h-6" />
                </div>
                <span className="px-2 py-1 bg-slate-600 text-slate-300 rounded text-xs font-medium">
                  {cert.category}
                </span>
              </div>

              <h3 className="text-lg font-bold text-white mb-2">{cert.title}</h3>
              <p className="text-slate-300 text-sm mb-4">{cert.issuer}</p>

              <button className="inline-flex items-center text-primary-400 hover:text-primary-300 transition-colors duration-200 text-sm font-medium">
                <ExternalLink className="w-4 h-4 mr-1" />
                View Certificate
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;