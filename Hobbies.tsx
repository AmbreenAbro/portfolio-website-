import { Palette, Music, BookOpen, Heart } from 'lucide-react';

const Hobbies = () => {
  const hobbies = [
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Drawing & Sketching",
      color: "purple"
    },
    {
      icon: <Music className="w-8 h-8" />,
      title: "Singing & Music",
      color: "blue"
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Reading",
      color: "teal"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Community Volunteering",
      color: "pink"
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      purple: "bg-purple-100 text-purple-600",
      blue: "bg-blue-100 text-blue-600",
      teal: "bg-teal-100 text-teal-600",
      pink: "bg-pink-100 text-pink-600"
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <section className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Hobbies & Interests</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-secondary-600 mx-auto"></div>
          <p className="mt-6 text-lg text-slate-300 max-w-3xl mx-auto">
            Beyond work, I enjoy creative pursuits and community engagement
          </p>
        </div>

        {/* Hobbies Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {hobbies.map((hobby, index) => (
            <div
              key={index}
              className="bg-slate-800/80 rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow duration-300 border border-slate-700/50"
            >
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${getColorClasses(hobby.color)}`}>
                {hobby.icon}
              </div>
              <h3 className="text-lg font-bold text-white">{hobby.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hobbies;
