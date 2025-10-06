import React, { useState } from "react";
import { Globe, Palette, PenTool } from "lucide-react";

const categories = [
  {
    category: "Web Development",
    icon: <Globe className="w-6 h-6 text-blue-400 animate-float" />,
    color: "blue",
    platform: {
      name: "GitHub",
      url: "https://github.com/AmbreenAbro",
    },
  },
  {
    category: "UI/UX Design",
    icon: <Palette className="w-6 h-6 text-pink-400 animate-float" />,
    color: "pink",
    platform: {
      name: "Behance",
      url: "https://www.behance.net/Ambreen",
    },
  },
  {
    category: "Graphic Design",
    icon: <PenTool className="w-6 h-6 text-green-400 animate-float" />,
    color: "green",
    platform: {
      name: "Behance",
      url: "https://www.behance.net/Ambreen",
    },
  },
];

export default function ProjectSection() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const selectedCatObj = categories.find(
    (cat) => cat.category === selectedCategory
  );

  return (
    <div className="p-6 max-w-7xl mx-auto animate-fade-in-up">
      <h2 className="text-4xl font-bold mb-10 text-center text-gradient-primary">
        My Projects
      </h2>

      {/* Category Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {categories.map((cat, index) => (
          <div
            key={index}
            className="glass shadow-professional-lg rounded-2xl p-6 text-center hover:scale-105 transition-professional"
          >
            <div className="flex justify-center mb-4">{cat.icon}</div>
            <h3 className="text-xl font-semibold mb-4 text-gradient-accent">
              {cat.category}
            </h3>
            <button
              onClick={() =>
                setSelectedCategory(
                  selectedCategory === cat.category ? null : cat.category
                )
              }
              className={`gradient-primary text-white px-5 py-2 rounded-lg shadow-professional transition-professional hover:opacity-90`}
            >
              {selectedCategory === cat.category
                ? "Hide Projects"
                : "View Projects"}
            </button>
          </div>
        ))}
      </div>

      {/* When category is selected → Show only the platform link */}
      {selectedCatObj && (
        <div className="mt-12 text-center animate-fade-in-up">
          <h3 className="text-3xl font-bold mb-6 text-gradient-accent">
            {selectedCategory} Projects
          </h3>

          <div className="flex justify-center">
            <a
              href={selectedCatObj.platform.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-gray-900 to-gray-700 text-white rounded-xl shadow-lg hover:opacity-90 transition"
            >
              Visit {selectedCatObj.platform.name}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 3h7v7m0 0L10 14m11-4L10 14"
                />
              </svg>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
