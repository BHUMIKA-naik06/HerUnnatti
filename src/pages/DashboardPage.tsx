import { MessageCircle, Mic, BookOpen, Users, Briefcase, TrendingUp, Bell, Award, ChevronRight, Flame } from 'lucide-react';
import Card from '../components/ui/Card';

interface DashboardPageProps {
  onNavigate: (page: string) => void;
  darkMode: boolean;
  language: string;
}

const greetings: Record<string, string> = {
  en: 'Good Morning',
  hi: 'नमस्ते',
  ta: 'வணக்கம்',
  te: 'నమస్కారం',
  kn: 'ನಮಸ್ಕಾರ',
};

const featureCards = [
  {
    id: 'chat',
    icon: MessageCircle,
    title: 'AI Assistant',
    desc: 'Ask anything in your language',
    color: 'from-pink-400 to-rose-500',
    bg: 'bg-pink-50',
    badge: 'Always Available',
  },
  {
    id: 'voice',
    icon: Mic,
    title: 'Voice Help',
    desc: 'Speak, we listen & help',
    color: 'from-purple-400 to-violet-500',
    bg: 'bg-purple-50',
    badge: '10 Languages',
  },
  {
    id: 'learning',
    icon: BookOpen,
    title: 'Learning Hub',
    desc: 'Free courses & resources',
    color: 'from-orange-400 to-amber-500',
    bg: 'bg-orange-50',
    badge: '50+ Courses',
  },
  {
    id: 'mentorship',
    icon: Users,
    title: 'Mentorship',
    desc: 'Connect with a mentor today',
    color: 'from-teal-400 to-cyan-500',
    bg: 'bg-teal-50',
    badge: '500+ Mentors',
  },
  {
    id: 'opportunities',
    icon: Briefcase,
    title: 'Opportunities',
    desc: 'Jobs, schemes & scholarships',
    color: 'from-blue-400 to-indigo-500',
    bg: 'bg-blue-50',
    badge: 'New Today',
  },
  {
    id: 'community',
    icon: Users,
    title: 'Community',
    desc: 'Share, ask & support each other',
    color: 'from-rose-400 to-pink-500',
    bg: 'bg-rose-50',
    badge: 'Active Now',
  },
];

const quickActions = [
  { label: 'Government Schemes', icon: '🏛️' },
  { label: 'Get a Loan', icon: '💰' },
  { label: 'Legal Help', icon: '⚖️' },
  { label: 'Health Tips', icon: '🏥' },
];

const recentActivity = [
  { text: 'Completed: Financial Basics Module', time: '2h ago', icon: Award },
  { text: 'New mentor match found', time: '5h ago', icon: Users },
  { text: 'PM Ujjwala scheme update', time: '1d ago', icon: Bell },
];

export default function DashboardPage({ onNavigate, darkMode, language }: DashboardPageProps) {
  const greeting = greetings[language] || greetings.en;

  return (
    <div className={`min-h-screen pb-24 ${darkMode ? 'bg-gray-950' : 'bg-gray-50'}`}>
      <div className="bg-gradient-to-r from-pink-500 via-rose-500 to-orange-500 px-4 sm:px-6 pt-8 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-pink-100 text-sm font-medium">{greeting},</p>
              <h1 className="text-white text-2xl sm:text-3xl font-bold mt-1">Priya Devi</h1>
              <p className="text-pink-100 mt-1 text-sm">Keep learning, keep growing!</p>
            </div>
            <div className="flex gap-3">
              <button className="relative w-10 h-10 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <Bell className="w-5 h-5 text-white" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-orange-400 rounded-full" />
              </button>
              <div className="w-10 h-10 bg-white/20 rounded-2xl flex items-center justify-center text-white font-bold backdrop-blur-sm">
                P
              </div>
            </div>
          </div>

          <div className="mt-6 flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {[
              { label: 'Streak', value: '7 days', icon: Flame, color: 'text-orange-300' },
              { label: 'Courses', value: '3 Active', icon: BookOpen, color: 'text-pink-200' },
              { label: 'Points', value: '240 pts', icon: Award, color: 'text-yellow-300' },
            ].map((s) => (
              <div key={s.label} className="flex-shrink-0 bg-white/15 backdrop-blur-sm rounded-2xl px-4 py-3 flex items-center gap-2">
                <s.icon className={`w-4 h-4 ${s.color}`} />
                <div>
                  <p className="text-white font-bold text-sm">{s.value}</p>
                  <p className="text-pink-200 text-xs">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-10">
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-3xl shadow-xl p-4 mb-6`}>
          <p className={`text-xs font-semibold uppercase tracking-wider mb-3 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Quick Ask</p>
          <div className="flex flex-wrap gap-2">
            {quickActions.map((a) => (
              <button
                key={a.label}
                onClick={() => onNavigate('chat')}
                className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-medium transition-all hover:scale-105 ${
                  darkMode ? 'bg-gray-700 text-gray-200 hover:bg-gray-600' : 'bg-pink-50 text-pink-700 hover:bg-pink-100'
                }`}
              >
                <span>{a.icon}</span>
                {a.label}
              </button>
            ))}
          </div>
        </div>

        <h2 className={`text-lg font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>What would you like to do?</h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
          {featureCards.map((card) => (
            <Card
              key={card.id}
              hover
              onClick={() => onNavigate(card.id === 'voice' ? 'chat' : card.id)}
              className={`p-4 ${darkMode ? '!bg-gray-800 !border-gray-700' : ''}`}
            >
              <div className={`w-12 h-12 bg-gradient-to-br ${card.color} rounded-2xl flex items-center justify-center mb-3 shadow-md`}>
                <card.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className={`font-bold text-sm mb-1 ${darkMode ? 'text-white' : 'text-gray-800'}`}>{card.title}</h3>
              <p className={`text-xs leading-relaxed mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{card.desc}</p>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${darkMode ? 'bg-gray-700 text-gray-300' : card.bg + ' text-gray-600'}`}>
                {card.badge}
              </span>
            </Card>
          ))}
        </div>

        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-3xl shadow-sm p-5 mb-6`}>
          <div className="flex items-center justify-between mb-4">
            <h2 className={`font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Your Progress</h2>
            <TrendingUp className="w-5 h-5 text-pink-500" />
          </div>
          <div className="space-y-3">
            {[
              { label: 'Financial Literacy', percent: 65, color: 'from-pink-400 to-rose-500' },
              { label: 'Legal Rights', percent: 40, color: 'from-purple-400 to-violet-500' },
              { label: 'Digital Skills', percent: 80, color: 'from-orange-400 to-amber-500' },
            ].map((p) => (
              <div key={p.label}>
                <div className="flex justify-between text-sm mb-1">
                  <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>{p.label}</span>
                  <span className="text-pink-500 font-semibold">{p.percent}%</span>
                </div>
                <div className={`h-2 ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-full overflow-hidden`}>
                  <div
                    className={`h-full bg-gradient-to-r ${p.color} rounded-full transition-all duration-1000`}
                    style={{ width: `${p.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-3xl shadow-sm p-5`}>
          <h2 className={`font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Recent Activity</h2>
          <div className="space-y-3">
            {recentActivity.map((a, i) => (
              <div key={i} className={`flex items-center gap-3 p-3 rounded-2xl ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <div className="w-9 h-9 bg-gradient-to-br from-pink-400 to-rose-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <a.icon className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium truncate ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>{a.text}</p>
                  <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{a.time}</p>
                </div>
                <ChevronRight className={`w-4 h-4 flex-shrink-0 ${darkMode ? 'text-gray-600' : 'text-gray-300'}`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
