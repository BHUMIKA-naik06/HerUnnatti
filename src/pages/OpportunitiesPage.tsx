import { useState } from 'react';
import { Briefcase, GraduationCap, Building2, Heart, MapPin, Clock, ExternalLink, Search, ChevronDown } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

interface OpportunitiesPageProps {
  darkMode: boolean;
}

const categories = [
  { id: 'all', label: 'All', icon: '🌟' },
  { id: 'job', label: 'Jobs', icon: '💼' },
  { id: 'scheme', label: 'Schemes', icon: '🏛️' },
  { id: 'scholarship', label: 'Scholarships', icon: '🎓' },
  { id: 'training', label: 'Training', icon: '📋' },
];

const opportunities = [
  {
    id: 1,
    title: 'PM Mudra Yojana',
    org: 'Government of India',
    category: 'scheme',
    location: 'All India',
    deadline: 'Open',
    amount: 'Up to ₹10 Lakh',
    desc: 'Business loans for small entrepreneurs without collateral. Easy application at any bank.',
    tags: ['Business', 'Loan', 'No Collateral'],
    icon: '💰',
    color: 'from-orange-400 to-amber-500',
    new: true,
  },
  {
    id: 2,
    title: 'Anganwadi Worker',
    org: 'ICDS - State Government',
    category: 'job',
    location: 'Rural Areas',
    deadline: '15 Feb 2025',
    amount: '₹8,000 - ₹12,000/month',
    desc: 'Join as an Anganwadi worker or helper. Serve your community while earning a stable income.',
    tags: ['Government Job', 'Rural', 'Healthcare'],
    icon: '👶',
    color: 'from-pink-400 to-rose-500',
    new: true,
  },
  {
    id: 3,
    title: 'National Scholarship for Girls',
    org: 'Ministry of Education',
    category: 'scholarship',
    location: 'All India',
    deadline: '31 March 2025',
    amount: 'Up to ₹25,000/year',
    desc: 'Merit-based scholarship for girls pursuing higher education. Apply online on NSP portal.',
    tags: ['Education', 'Girls', 'Merit'],
    icon: '🎓',
    color: 'from-purple-400 to-violet-500',
    new: false,
  },
  {
    id: 4,
    title: 'ASHA Worker Recruitment',
    org: 'National Health Mission',
    category: 'job',
    location: 'Rural Villages',
    deadline: 'Rolling',
    amount: '₹2,000 - ₹4,000/month + incentives',
    desc: 'Become a health worker for your village. Training provided. Support maternal & child health.',
    tags: ['Healthcare', 'Village', 'Government'],
    icon: '🏥',
    color: 'from-teal-400 to-cyan-500',
    new: false,
  },
  {
    id: 5,
    title: 'Free Tailoring Training',
    org: 'PMKVY - Skill India',
    category: 'training',
    location: 'Multiple States',
    deadline: 'Open',
    amount: 'Free + ₹500 stipend',
    desc: 'Learn tailoring, embroidery and garment making in 3 months. Get certified by Skill India.',
    tags: ['Skill', 'Free', 'Handicraft'],
    icon: '🧵',
    color: 'from-rose-400 to-pink-500',
    new: true,
  },
  {
    id: 6,
    title: 'Mahila Samridhi Yojana',
    org: 'NMDFC',
    category: 'scheme',
    location: 'All India',
    deadline: 'Open',
    amount: '₹1.4 Lakh loan at 4% interest',
    desc: 'Micro-credit scheme for minority women entrepreneurs. Simple process through SHGs.',
    tags: ['Loan', 'Minority', 'Entrepreneur'],
    icon: '🌸',
    color: 'from-emerald-400 to-teal-500',
    new: false,
  },
  {
    id: 7,
    title: 'Digital Sakhhi Program',
    org: 'CSC - Digital India',
    category: 'training',
    location: 'Rural India',
    deadline: 'Open',
    amount: 'Free + earning opportunity',
    desc: 'Become a Village Level Entrepreneur providing digital services. Earn while helping your village.',
    tags: ['Digital', 'Entrepreneur', 'Rural'],
    icon: '📱',
    color: 'from-blue-400 to-indigo-500',
    new: true,
  },
  {
    id: 8,
    title: 'Beti Bachao Beti Padhao',
    org: 'Ministry of Women & Child',
    category: 'scheme',
    location: 'Selected Districts',
    deadline: 'Ongoing',
    amount: 'Varied benefits',
    desc: 'Promote education and welfare of girl children. Multiple financial benefits for families.',
    tags: ['Girls Education', 'Welfare', 'Child'],
    icon: '👧',
    color: 'from-yellow-400 to-orange-500',
    new: false,
  },
];

const locations = ['All India', 'Rural Areas', 'North India', 'South India', 'East India', 'West India'];

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  job: Briefcase,
  scheme: Building2,
  scholarship: GraduationCap,
  training: Heart,
};

export default function OpportunitiesPage({ darkMode }: OpportunitiesPageProps) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('All India');
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);

  const filtered = opportunities.filter((o) => {
    const matchCat = activeCategory === 'all' || o.category === activeCategory;
    const matchSearch =
      o.title.toLowerCase().includes(search.toLowerCase()) ||
      o.desc.toLowerCase().includes(search.toLowerCase()) ||
      o.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    return matchCat && matchSearch;
  });

  return (
    <div className={`min-h-screen pb-24 ${darkMode ? 'bg-gray-950' : 'bg-gray-50'}`}>
      <div className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 px-4 sm:px-6 pt-8 pb-16">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-white text-2xl font-bold mb-1">Opportunities</h1>
          <p className="text-blue-100 text-sm mb-5">Jobs, schemes, scholarships & training near you</p>

          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search opportunities..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white text-gray-800 placeholder-gray-400 text-sm outline-none"
              />
            </div>
            <div className="relative">
              <button
                onClick={() => setShowLocationDropdown(!showLocationDropdown)}
                className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-white text-gray-700 text-sm font-medium shadow-md"
              >
                <MapPin className="w-4 h-4 text-blue-500" />
                <span className="hidden sm:inline max-w-24 truncate">{location}</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {showLocationDropdown && (
                <div className={`absolute top-full mt-2 right-0 z-20 rounded-2xl shadow-xl overflow-hidden min-w-36 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
                  {locations.map((l) => (
                    <button
                      key={l}
                      onClick={() => {
                        setLocation(l);
                        setShowLocationDropdown(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                        location === l
                          ? 'bg-blue-50 text-blue-600 font-medium'
                          : darkMode
                          ? 'text-gray-300 hover:bg-gray-700'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              )}
            </div>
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
                  ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md'
                  : darkMode
                  ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  : 'bg-white text-gray-700 shadow-sm hover:bg-blue-50'
              }`}
            >
              <span>{c.icon}</span>
              {c.label}
            </button>
          ))}
        </div>

        <p className={`text-sm mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          {filtered.length} opportunities found
        </p>

        <div className="space-y-4">
          {filtered.map((opp) => {
            const CatIcon = categoryIcons[opp.category] || Briefcase;
            return (
              <Card key={opp.id} hover className={`${darkMode ? '!bg-gray-800 !border-gray-700' : ''}`}>
                <div className="p-5">
                  <div className="flex items-start gap-4">
                    <div className={`w-14 h-14 bg-gradient-to-br ${opp.color} rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 shadow-md`}>
                      {opp.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className={`font-bold text-base ${darkMode ? 'text-white' : 'text-gray-900'}`}>{opp.title}</h3>
                            {opp.new && (
                              <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold">New</span>
                            )}
                          </div>
                          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{opp.org}</p>
                        </div>
                        <div className={`hidden sm:flex items-center gap-1 text-xs px-3 py-1.5 rounded-xl flex-shrink-0 ${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-blue-50 text-blue-700'}`}>
                          <CatIcon className="w-3 h-3" />
                          {opp.category.charAt(0).toUpperCase() + opp.category.slice(1)}
                        </div>
                      </div>

                      <p className={`text-sm leading-relaxed my-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{opp.desc}</p>

                      <div className={`flex flex-wrap items-center gap-3 text-xs mb-3 ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" /> {opp.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {opp.deadline}
                        </div>
                        <div className={`font-semibold ${darkMode ? 'text-green-400' : 'text-green-600'}`}>
                          {opp.amount}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {opp.tags.map((t) => (
                          <span key={t} className={`text-xs px-2 py-0.5 rounded-lg ${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'}`}>
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1 sm:flex-none">
                          Apply Now <ExternalLink className="w-3 h-3" />
                        </Button>
                        <button className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                          Save
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
