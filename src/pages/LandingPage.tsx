import { ArrowRight, MessageCircle, BookOpen, Users, Briefcase, Star, Shield, Heart, Sparkles } from 'lucide-react';
import Button from '../components/ui/Button';

interface LandingPageProps {
  onNavigate: (page: string) => void;
  darkMode: boolean;
}

export default function LandingPage({ onNavigate, darkMode }: LandingPageProps) {
  const features = [
    { icon: MessageCircle, title: 'AI Assistant', desc: 'Get answers in your language, anytime', color: 'from-pink-400 to-rose-500' },
    { icon: BookOpen, title: 'Learning Hub', desc: 'Free courses on finance, health & rights', color: 'from-purple-400 to-violet-500' },
    { icon: Users, title: 'Mentorship', desc: 'Connect with inspiring women mentors', color: 'from-orange-400 to-amber-500' },
    { icon: Briefcase, title: 'Opportunities', desc: 'Jobs, schemes & scholarships near you', color: 'from-teal-400 to-cyan-500' },
  ];

  const stats = [
    { value: '2L+', label: 'Women Helped' },
    { value: '500+', label: 'Mentors' },
    { value: '10+', label: 'Languages' },
    { value: '98%', label: 'Satisfaction' },
  ];

  const testimonials = [
    { name: 'Priya, Tamil Nadu', text: 'I got a scholarship through Herunnatti. My life has changed completely.', rating: 5 },
    { name: 'Anita, Rajasthan', text: 'The voice assistant helped me understand PM schemes in Hindi. So easy!', rating: 5 },
    { name: 'Sunita, Bihar', text: 'Found my mentor here. She guided me to start my own business.', rating: 5 },
  ];

  return (
    <div className={`${darkMode ? 'bg-gray-950 text-white' : ''}`}>
      <section className="relative overflow-hidden min-h-[90vh] flex items-center">
        <div className={`absolute inset-0 ${darkMode ? 'bg-gradient-to-br from-gray-900 via-gray-900 to-pink-950' : 'bg-gradient-to-br from-pink-50 via-rose-50 to-orange-50'}`} />
        <div className="absolute top-20 left-10 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
        <div className="absolute top-40 right-10 w-72 h-72 bg-orange-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" style={{ animationDelay: '4s' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-pink-100 text-pink-700 px-4 py-2 rounded-full text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              Women Empowerment Platform
            </div>

            <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Empowering Women Through{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-rose-500 to-orange-500">
                Knowledge & Opportunities
              </span>
            </h1>

            <p className={`text-xl leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Learn • Connect • Grow • Lead
            </p>

            <p className={`text-lg leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Your trusted companion for accessing government schemes, education, mentorship, and career opportunities — in your language, at your pace.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" onClick={() => onNavigate('dashboard')}>
                Get Started <ArrowRight className="w-5 h-5" />
              </Button>
              <Button variant="outline" size="lg" onClick={() => onNavigate('chat')}>
                <MessageCircle className="w-5 h-5" />
                Talk to Assistant
              </Button>
            </div>

            <div className={`flex items-center gap-4 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              <div className="flex -space-x-2">
                {['bg-pink-400', 'bg-rose-400', 'bg-orange-400', 'bg-amber-400'].map((c, i) => (
                  <div key={i} className={`w-8 h-8 ${c} rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold`}>
                    {['P', 'A', 'S', 'M'][i]}
                  </div>
                ))}
              </div>
              <span>Join 2 lakh+ women already learning</span>
            </div>
          </div>

          <div className="relative hidden md:block">
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-400 to-orange-400 rounded-[40%_60%_70%_30%/40%_50%_60%_50%] opacity-20 animate-morph" />
              <div className="absolute inset-8 bg-gradient-to-br from-rose-300 to-pink-400 rounded-[60%_40%_30%_70%/60%_50%_40%_60%] opacity-30 animate-morph" style={{ animationDelay: '2s' }} />

              <div className="relative z-10 flex items-center justify-center h-full">
                <div className="text-center space-y-6">
                  <div className="w-40 h-40 mx-auto bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center shadow-2xl shadow-pink-300">
                    <Heart className="w-20 h-20 text-white fill-white" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {features.map((f) => (
                      <div key={f.title} className={`${darkMode ? 'bg-gray-800' : 'bg-white'} p-3 rounded-2xl shadow-md text-center`}>
                        <div className={`w-10 h-10 bg-gradient-to-br ${f.color} rounded-xl flex items-center justify-center mx-auto mb-2`}>
                          <f.icon className="w-5 h-5 text-white" />
                        </div>
                        <p className={`text-xs font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>{f.title}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`py-16 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className={`text-center p-6 rounded-3xl ${darkMode ? 'bg-gray-800' : 'bg-gradient-to-br from-pink-50 to-rose-50'}`}>
                <div className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-600">{s.value}</div>
                <div className={`mt-1 text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`py-20 ${darkMode ? 'bg-gray-950' : 'bg-gradient-to-br from-pink-50 to-orange-50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className={`text-3xl sm:text-4xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Everything You Need to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-orange-500">Thrive</span>
            </h2>
            <p className={`mt-4 text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Simple tools, big impact</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className={`${darkMode ? 'bg-gray-800 hover:bg-gray-750' : 'bg-white'} p-6 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group`}
                onClick={() => onNavigate(f.title === 'AI Assistant' ? 'chat' : f.title === 'Learning Hub' ? 'learning' : f.title === 'Mentorship' ? 'mentorship' : 'opportunities')}
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${f.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                  <f.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className={`text-lg font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{f.title}</h3>
                <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Stories of Change
            </h2>
            <p className={`mt-3 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Real women, real transformation</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className={`p-6 rounded-3xl ${darkMode ? 'bg-gray-800' : 'bg-gradient-to-br from-pink-50 to-rose-50'}`}>
                <div className="flex mb-3">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className={`text-base leading-relaxed mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {t.name[0]}
                  </div>
                  <span className={`font-semibold text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{t.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="relative bg-gradient-to-r from-pink-500 via-rose-500 to-orange-500 rounded-3xl p-12 overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 right-0 w-60 h-60 bg-white rounded-full translate-x-1/2 translate-y-1/2" />
            </div>
            <div className="relative">
              <Shield className="w-12 h-12 text-white/80 mx-auto mb-4" />
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Your Journey Starts Today</h2>
              <p className="text-white/80 text-lg mb-8">"Every woman who learns, teaches. Every woman who grows, lifts others."</p>
              <Button
                variant="outline"
                size="xl"
                onClick={() => onNavigate('dashboard')}
                className="bg-white text-pink-600 border-white hover:bg-pink-50"
              >
                Begin Now <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
