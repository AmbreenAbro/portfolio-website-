import { Code, Palette, Brain, Users, Database, Smartphone } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Web Development",
      skills: ["HTML", "CSS", "JavaScript", "PHP", "Python", "React"],
      color: "primary"
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "UI/UX Design",
      skills: ["Wireframes", "Mockups", "Prototypes", "Figma", "User Research"],
      color: "secondary"
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Graphic Design",
      skills: ["Adobe Suite", "Posters", "Flyers", "Social Media Graphics", "Branding"],
      color: "accent"
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: "Programming",
      skills: ["C++", "Java", "Python", "Data Structures", "Algorithms"],
      color: "success"
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI & Data Analytics",
      skills: ["Machine Learning", "Data Analysis", "Automation", "Generative AI"],
      color: "warning"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Soft Skills",
      skills: ["Teamwork", "Event Management", "Leadership", "Communication"],
      color: "error"
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      primary: "bg-primary-100 text-primary-600 border-primary-200",
      secondary: "bg-secondary-100 text-secondary-600 border-secondary-200",
      accent: "bg-accent-100 text-accent-600 border-accent-200",
      success: "bg-success-100 text-success-600 border-success-200",
      warning: "bg-warning-100 text-warning-600 border-warning-200",
      error: "bg-error-100 text-error-600 border-error-200"
    };
    return colors[color as keyof typeof colors] || colors.primary;
  };

  return (
    <section id="skills" className="py-24 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">Skills & Expertise</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-secondary-600 mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-slate-300 max-w-3xl mx-auto">
            A comprehensive skill set spanning development, design, and emerging technologies
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-slate-800/80 backdrop-blur-sm rounded-2xl p-8 shadow-professional hover:shadow-professional-lg transition-professional border border-slate-700/50 group">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${getColorClasses(category.color)} group-hover:scale-110 transition-professional`}>
                {category.icon}
              </div>
              
              <h3 className="text-xl font-bold text-white mb-4 tracking-tight">{category.title}</h3>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1.5 bg-slate-700 text-slate-300 rounded-full text-sm font-medium hover:bg-slate-600 transition-professional border border-slate-600"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;