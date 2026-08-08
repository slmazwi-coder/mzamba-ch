import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Calculator, Globe, Languages, FlaskConical, Briefcase, Palette, Wrench } from 'lucide-react';

const subjects = [
  {
    category: 'Languages',
    color: 'bg-amber-50 border-amber-200',
    iconColor: 'text-amber-700',
    items: [
      { name: 'Home Language (isiXhosa)', icon: Languages, description: 'Mother tongue language development, literature, and oral communication.' },
      { name: 'First Additional Language (English)', icon: Languages, description: 'English reading, writing, communication and literary analysis.' },
    ]
  },
  {
    category: 'Mathematics',
    color: 'bg-blue-50 border-blue-200',
    iconColor: 'text-school-blue',
    items: [
      { name: 'Mathematics', icon: Calculator, description: 'Mathematical reasoning, algebra, geometry, trigonometry and calculus for the NSC.' },
      { name: 'Mathematical Literacy', icon: Calculator, description: 'Practical mathematical skills applied to everyday life and real-world problem solving.' },
    ]
  },
  {
    category: 'Social Sciences & Commerce',
    color: 'bg-green-50 border-green-200',
    iconColor: 'text-green-700',
    items: [
      { name: 'History', icon: Globe, description: 'South African and world history — understanding the past to shape the future.' },
      { name: 'Geography', icon: Globe, description: 'Physical and human geography — climate, landforms, population and environmental management.' },
      { name: 'Accounting', icon: Briefcase, description: 'Financial record keeping, reporting and analysis for business and personal finance.' },
      { name: 'Business Studies', icon: Briefcase, description: 'Understanding business environments, management and entrepreneurship.' },
      { name: 'Economics', icon: Briefcase, description: 'Micro and macroeconomics — market systems, fiscal policy and economic development.' },
      { name: 'Life Orientation', icon: BookOpen, description: 'Personal development, citizenship, physical education and career guidance (compulsory for all grades).' },
    ]
  },
  {
    category: 'Agricultural & Technical',
    color: 'bg-purple-50 border-purple-200',
    iconColor: 'text-purple-700',
    items: [
      { name: 'Agricultural Sciences', icon: FlaskConical, description: 'Study of crop and animal science, soil management and sustainable farming practices.' },
    ]
  },
  {
    category: 'Senior Phase (Grades 8–9)',
    color: 'bg-amber-50 border-amber-200',
    iconColor: 'text-amber-700',
    items: [
      { name: 'Natural Sciences', icon: FlaskConical, description: 'Integrated introduction to physical and life sciences.' },
      { name: 'Technology', icon: Wrench, description: 'Design, technology and problem-solving skills.' },
      { name: 'Social Sciences', icon: Globe, description: 'History and Geography foundations.' },
      { name: 'Economic & Management Sciences', icon: Briefcase, description: 'Introduction to economics, entrepreneurship and financial literacy.' },
      { name: 'Creative Arts', icon: Palette, description: 'Visual and performing arts, music and drama.' },
    ]
  }
];

export const Subjects = () => {
  const [activeCategory, setActiveCategory] = useState('Languages');
  const current = subjects.find(s => s.category === activeCategory)!;

  return (
    <div className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <h1 className="section-title">Subjects & Curriculum</h1>
        <p className="text-center text-gray-500 max-w-2xl mx-auto mb-10 -mt-4">
          We offer a comprehensive CAPS curriculum from Grade 8 to Grade 12, covering academic, commercial and agricultural subjects required for the National Senior Certificate.
        </p>

        {/* Category tabs */}
        <div className="flex flex-wrap gap-3 justify-center mb-10">
          {subjects.map(s => (
            <button
              key={s.category}
              onClick={() => setActiveCategory(s.category)}
              className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all border-2 ${activeCategory === s.category ? 'bg-school-blue text-white border-school-blue' : 'bg-white text-school-blue border-school-blue hover:bg-blue-50'}`}
            >
              {s.category}
            </button>
          ))}
        </div>

        {/* Subjects grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {current.items.map((subj, i) => (
            <motion.div
              key={subj.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.25 }}
              className={`rounded-2xl border-2 p-6 ${current.color} hover:shadow-lg transition-shadow`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className={`p-2.5 bg-white rounded-xl shadow-sm ${current.iconColor}`}>
                  <subj.icon size={22} />
                </div>
                <h3 className="text-lg font-bold text-gray-900">{subj.name}</h3>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">{subj.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center text-sm text-gray-400 italic">
          Subject offerings may be updated — please contact the school for the latest curriculum details.
        </div>
      </div>
    </div>
  );
};
