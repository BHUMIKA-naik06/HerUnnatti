import { useState } from 'react';
import { Play, BookOpen, Clock, Star, Lock, CheckCircle, Search } from 'lucide-react';
import Card from '../components/ui/Card';

interface LearningPageProps {
  darkMode: boolean;
}

const categories = [
  { id: 'all', label: 'All', icon: '📚' },
  { id: 'finance', label: 'Finance', icon: '💰' },
  { id: 'education', label: 'Education', icon: '🎓' },
  { id: 'legal', label: 'Legal Rights', icon: '⚖️' },
  { id: 'health', label: 'Health', icon: '🏥' },
  { id: 'digital', label: 'Digital', icon: '📱' },
  { id: 'business', label: 'Business', icon: '🏪' },
];

const courses = [
  {
    id: 1,
    title: 'Understanding Bank Accounts',
    desc: 'Learn how to open and use a bank account safely',
    category: 'finance',
    duration: '20 min',
    rating: 4.9,
    students: '12K',
    level: 'Beginner',
    color: 'from-pink-400 to-rose-500',
    completed: true,
    free: true,
    icon: '💳',
  },
  {
    id: 2,
    title: 'Government Schemes for Women',
    desc: 'Explore PM Ujjwala, Mudra, Mahila Samridhi and more',
    category: 'education',
    duration: '35 min',
    rating: 4.8,
    students: '28K',
    level: 'Beginner',
    color: 'from-orange-400 to-amber-500',
    completed: false,
    free: true,
    icon: '🏛️',
  },
  {
    id: 3,
    title: 'Know Your Legal Rights',
    desc: 'Domestic violence laws, property rights, and more',
    category: 'legal',
    duration: '45 min',
    rating: 4.7,
    students: '9K',
    level: 'Intermediate',
    color: 'from-purple-400 to-violet-500',
    completed: false,
    free: true,
    icon: '⚖️',
  },
  {
    id: 4,
    title: 'Basic Health & Nutrition',
    desc: 'Essential health tips for women and families',
    category: 'health',
    duration: '30 min',
    rating: 4.9,
    students: '15K',
    level: 'Beginner',
    color: 'from-teal-400 to-cyan-500',
    completed: false,
    free: true,
    icon: '🌿',
  },
  {
    id: 5,
    title: 'Starting Your Own Business',
    desc: 'From idea to your first sale - simple steps',
    category: 'business',
    duration: '60 min',
    rating: 4.8,
    students: '7K',
    level: 'Intermediate',
    color: 'from-blue-400 to-indigo-500',
    completed: false,
    free: false,
    icon: '🏪',
  },
  {
    id: 6,
    title: 'Using a Smartphone',
    desc: 'Learn apps, payments, and staying safe online',
    category: 'digital',
    duration: '25 min',
    rating: 4.6,
    students: '20K',
    level: 'Beginner',
    color: 'from-rose-400 to-pink-500',
    completed: false,
    free: true,
    icon: '📱',
  },
  {
    id: 7,
    title: 'Savings & Investment Basics',
    desc: 'How to save money and make it grow',
    category: 'finance',
    duration: '40 min',
    rating: 4.7,
    students: '11K',
    level: 'Intermediate',
    color: 'from-yellow-400 to-orange-500',
    completed: false,
    free: true,
    icon: '📈',
  },
  {
    id: 8,
    title: 'Child Education Rights',
    desc: 'RTE, scholarships, and government schools',
    category: 'legal',
    duration: '25 min',
    rating: 4.5,
    students: '6K',
    level: 'Beginner',
    color: 'from-emerald-400 to-teal-500',
    completed: false,
    free: true,
    icon: '🏫',
  },
];

export default function LearningPage({ darkMode }: LearningPageProps) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = courses.filter((c) => {
    const matchCat = activeCategory === 'all' || c.category === activeCategory;
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.desc.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className={`min-h-screen pb-24 ${darkMode ? 'bg-gray-950' : 'bg-gray-50'}`}>
      <div className="bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 px-4 sm:px-6 pt-8 pb-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-white/20 rounded-2xl flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-white text-2xl font-bold">Learning Hub</h1>
              <p className="text-orange-100 text-sm">50+ free courses in your language</p>
            </div>
          </div>

          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search courses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white text-gray-800 placeholder-gray-400 text-sm outline-none shadow-md"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-6">
        <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-hide mb-6">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveCategory(c.id)}
              className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-medium transition-all ${
                activeCategory === c.id
                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md'
                  : darkMode
                  ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  : 'bg-white text-gray-700 hover:bg-orange-50 shadow-sm'
              }`}
            >
              <span>{c.icon}</span>
              {c.label}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between mb-4">
          <p className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            {filtered.length} courses found
          </p>
          <div className="flex gap-2">
            <span className={`text-xs px-2 py-1 rounded-lg ${darkMode ? 'bg-teal-900/50 text-teal-400' : 'bg-teal-50 text-teal-700'}`}>
              ✓ Free Available
            </span>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((course) => (
            <Card key={course.id} hover className={`overflow-hidden ${darkMode ? '!bg-gray-800 !border-gray-700' : ''}`}>
              <div className={`h-28 bg-gradient-to-br ${course.color} flex items-center justify-center relative`}>
                <span className="text-5xl">{course.icon}</span>
                {course.completed && (
                  <div className="absolute top-3 right-3 w-7 h-7 bg-white rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-teal-500" />
                  </div>
                )}
                {!course.free && (
                  <div className="absolute top-3 left-3 bg-amber-400 text-white text-xs px-2 py-0.5 rounded-full font-semibold flex items-center gap-1">
                    <Lock className="w-3 h-3" /> Premium
                  </div>
                )}
                {course.free && (
                  <div className="absolute top-3 left-3 bg-teal-500 text-white text-xs px-2 py-0.5 rounded-full font-semibold">
                    Free
                  </div>
                )}
              </div>

              <div className="p-4">
                <div className={`text-xs font-medium mb-1 ${darkMode ? 'text-orange-400' : 'text-orange-500'}`}>
                  {course.level}
                </div>
                <h3 className={`font-bold text-sm mb-1 leading-tight ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {course.title}
                </h3>
                <p className={`text-xs leading-relaxed mb-3 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {course.desc}
                </p>

                <div className={`flex items-center gap-3 text-xs mb-3 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {course.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" /> {course.rating}
                  </div>
                  <div>{course.students} learners</div>
                </div>

                <button className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all active:scale-95 ${
                  course.completed
                    ? darkMode ? 'bg-teal-900 text-teal-400' : 'bg-teal-50 text-teal-600'
                    : 'bg-gradient-to-r from-orange-500 to-amber-500 text-white hover:shadow-md'
                }`}>
                  {course.completed ? (
                    <><CheckCircle className="w-4 h-4" /> Review</>
                  ) : (
                    <><Play className="w-4 h-4" /> Start Learning</>
                  )}
                </button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
