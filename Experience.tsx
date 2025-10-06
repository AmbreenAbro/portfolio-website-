import { Calendar, MapPin, Building } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: "Web Developer Intern",
      company: "Interns.pk",
      period: "Recent",
      location: "Remote",
      description: "Built responsive websites using HTML, CSS, and JavaScript with focus on modern web standards and user experience.",
      skills: ["HTML", "CSS", "JavaScript", "Responsive Design"]
    },
    {
      title: "Graphic Designer",
      company: "Printifyz, Interns.pk, Pakistan Training & Services",
      period: "Ongoing",
      location: "Multiple Organizations",
      description: "Designed comprehensive marketing materials including posters, flyers, and branding content for various clients.",
      skills: ["Adobe Suite", "Brand Design", "Print Design", "Visual Identity"]
    },
    {
      title: "Python Developer",
      company: "Freelance Projects",
      period: "2023-Present",
      location: "Remote",
      description: "Created automation scripts and functional Python applications for various clients, improving workflow efficiency.",
      skills: ["Python", "Automation", "Scripting", "Problem Solving"]
    },
    {
      title: "UI/UX Design Projects",
      company: "Google Certification",
      period: "2023",
      location: "Online",
      description: "Designed user-centered interfaces with comprehensive wireframes and prototypes following industry best practices.",
      skills: ["Figma", "User Research", "Prototyping", "Design Thinking"]
    },
    {
      title: "Community Design Volunteer",
      company: "GDSC, CSTEchClub, GYM, Pakistan Volunteer Force",
      period: "2022-Present",
      location: "Multiple Organizations",
      description: "Collaborated with teams to design event posters, digital media, and promotional materials for community events.",
      skills: ["Team Collaboration", "Event Design", "Social Media", "Community Engagement"]
    },
    {
      title: "Administrative Assistant",
      company: "HANDS, Jacobabad",
      period: "2022",
      location: "Jacobabad",
      description: "Managed projects, performed administrative tasks, and worked extensively with Excel for data management.",
      skills: ["Project Management", "Excel", "Administration", "Data Management"]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Professional Experience</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-secondary-600 mx-auto"></div>
          <p className="mt-6 text-lg text-slate-300 max-w-3xl mx-auto">
            My journey through various roles in development, design, and community engagement
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="bg-slate-800/80 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-slate-700/50">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-2">{exp.title}</h3>
                  <div className="flex items-center text-primary-400 mb-2">
                    <Building className="w-4 h-4 mr-2" />
                    <span className="font-medium">{exp.company}</span>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-slate-400">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              <p className="text-slate-300 mb-4 leading-relaxed">{exp.description}</p>

              <div className="flex flex-wrap gap-2">
                {exp.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1 bg-primary-900/50 text-primary-300 rounded-full text-sm font-medium"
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

export default Experience;