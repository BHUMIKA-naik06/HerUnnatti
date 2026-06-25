import { useState } from 'react';
import { Star, MessageCircle, Calendar, Globe, Search, Filter } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

interface MentorshipPageProps {
  darkMode: boolean;
}

const mentors = [
  {
    id: 1,
    name: 'Dr. Meena Sharma',
    role: 'Financial Expert & Entrepreneur',
    expertise: ['Finance', 'Business', 'Investment'],
    languages: ['Hindi', 'English'],
    state: 'Delhi',
    rating: 4.9,
    sessions: 320,
    bio: 'Helped 300+ rural women start businesses. Former banker with 15 years experience.',
    avatar: 'MS',
    color: 'from-pink-400 to-rose-500',
    available: true,
    free: true,
  },
  {
    id: 2,
    name: 'Lakshmi Venkatesh',
    role: 'Legal Aid Advocate',
    expertise: ['Legal Rights', 'Domestic Violence', 'Property Rights'],
    languages: ['Tamil', 'Telugu', 'English'],
    state: 'Tamil Nadu',
    rating: 4.8,
    sessions: 180,
    bio: 'Passionate about women\'s legal rights. Provides free legal guidance to rural communities.',
    avatar: 'LV',
    color: 'from-purple-400 to-violet-500',
    available: true,
    free: true,
  },
  {
    id: 3,
    name: 'Anita Kumari',
    role: 'Self-Help Group Leader',
    expertise: ['SHG', 'Microfinance', 'Handicrafts'],
    languages: ['Hindi', 'Bhojpuri'],
    state: 'Bihar',
    rating: 5.0,
    sessions: 450,
    bio: 'Started from zero, built an SHG of 200+ women. Empowering rural Bihar since 2015.',
    avatar: 'AK',
    color: 'from-orange-400 to-amber-500',
    available: false,
    free: true,
  },
  {
    id: 4,
    name: 'Priyanka Nair',
    role: 'Health & Wellness Coach',
    expertise: ['Health', 'Nutrition', 'Mental Wellbeing'],
    languages: ['Malayalam', 'Hindi', 'English'],
    state: 'Kerala',
    rating: 4.7,
    sessions: 240,
    bio: 'Trained nurse turned community health worker. Guides women on health & maternal care.',
    avatar: 'PN',
    color: 'from-teal-400 to-cyan-500',
    available: true,
    free: false,
  },
  {
    id: 5,
    name: 'Savita Bai Patil',
    role: 'Agriculture & Rural Expert',
    expertise: ['Farming', 'Govt Schemes', 'Rural Business'],
    languages: ['Marathi', 'Hindi'],
    state: 'Maharashtra',
    rating: 4.8,
    sessions: 160,
    bio: 'Farmer turned community leader. Helped 100+ farmers get government aid and modern techniques.',
    avatar: 'SP',
    color: 'from-green-400 to-emerald-500',
    available: true,
    free: true,
  },
  {
    id: 6,
    name: 'Rekha Devi',
    role: 'Digital Literacy Teacher',
    expertise: ['Digital Skills', 'Online Safety', 'UPI Payments'],
    languages: ['Hindi', 'Haryanvi'],
    state: 'Haryana',
    rating: 4.6,
    sessions: 390,
    bio: 'Teaching digital skills to rural women since 2018. Made 1000+ women digitally confident.',
    avatar: 'RD',
    color: 'from-blue-400 to-indigo-500',
    available: true,
    free: true,
  },
];

export default function MentorshipPage({ darkMode }: MentorshipPageProps) {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All Mentors' },
    { id: 'available', label: 'Available Now' },
    { id: 'free', label: 'Free Sessions' },
  ];

  const filtered = mentors.filter((m) => {
    const matchSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.expertise.some((e) => e.toLowerCase().includes(search.toLowerCase())) ||
      m.languages.some((l) => l.toLowerCase().includes(search.toLowerCase()));
    const matchFilter =
      activeFilter === 'all' ||
      (activeFilter === 'available' && m.available) ||
      (activeFilter === 'free' && m.free);
    return matchSearch && matchFilter;
  });

  return (
    <div className={`min-h-screen pb-24 ${darkMode ? 'bg-gray-950' : 'bg-gray-50'}`}>
      <div className="bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-500 px-4 sm:px-6 pt-8 pb-16">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-white text-2xl font-bold mb-1">Find Your Mentor</h1>
          <p className="text-teal-100 text-sm mb-5">Connect with inspiring women who can guide you</p>

          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, skill or language..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white text-gray-800 placeholder-gray-400 text-sm outline-none shadow-md"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-6">
        <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-hide mb-6">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id)}
              className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-medium transition-all ${
                activeFilter === f.id
                  ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-md'
                  : darkMode
                  ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  : 'bg-white text-gray-700 shadow-sm hover:bg-teal-50'
              }`}
            >
              {f.label}
            </button>
          ))}
          <button
            className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-medium transition-all ${
              darkMode ? 'bg-gray-800 text-gray-300' : 'bg-white text-gray-700 shadow-sm'
            }`}
          >
            <Filter className="w-3 h-3" /> Filter
          </button>
        </div>

        <p className={`text-sm mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          {filtered.length} mentors found
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((mentor) => (
            <Card key={mentor.id} hover className={`overflow-hidden ${darkMode ? '!bg-gray-800 !border-gray-700' : ''}`}>
              <div className={`h-20 bg-gradient-to-br ${mentor.color} relative`}>
                {mentor.available && (
                  <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm text-white text-xs px-2 py-0.5 rounded-full font-medium flex items-center gap-1">
                    <div className="w-1.5 h-1.5 bg-green-300 rounded-full animate-pulse" />
                    Available
                  </div>
                )}
              </div>

              <div className="px-5 pb-5 -mt-8">
                <div className={`w-16 h-16 bg-gradient-to-br ${mentor.color} rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg mb-3 border-2 ${darkMode ? 'border-gray-800' : 'border-white'}`}>
                  {mentor.avatar}
                </div>

                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className={`font-bold text-base ${darkMode ? 'text-white' : 'text-gray-900'}`}>{mentor.name}</h3>
                  {mentor.free && (
                    <span className="text-xs bg-teal-100 text-teal-700 px-2 py-0.5 rounded-full font-medium flex-shrink-0">
                      Free
                    </span>
                  )}
                </div>

                <p className={`text-sm mb-3 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{mentor.role}</p>

                <p className={`text-xs leading-relaxed mb-3 ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>{mentor.bio}</p>

                <div className="flex flex-wrap gap-1.5 mb-3">
                  {mentor.expertise.slice(0, 3).map((e) => (
                    <span key={e} className={`text-xs px-2 py-0.5 rounded-lg font-medium ${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-pink-50 text-pink-700'}`}>
                      {e}
                    </span>
                  ))}
                </div>

                <div className={`flex items-center gap-3 text-xs mb-4 ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    {mentor.rating}
                  </div>
                  <div>{mentor.sessions} sessions</div>
                  <div className="flex items-center gap-1">
                    <Globe className="w-3 h-3" />
                    {mentor.languages.join(', ')}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant={mentor.available ? 'primary' : 'outline'}
                    fullWidth
                    disabled={!mentor.available}
                    className={!mentor.available ? 'opacity-50 cursor-not-allowed' : ''}
                  >
                    <Calendar className="w-3 h-3" />
                    {mentor.available ? 'Book Session' : 'Unavailable'}
                  </Button>
                  <button className={`w-10 h-9 rounded-xl flex items-center justify-center transition-all flex-shrink-0 ${darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                    <MessageCircle className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
