import { useState } from 'react';
import Navbar from './components/ui/Navbar';
import FloatingMicButton from './components/ui/FloatingMicButton';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import ChatPage from './pages/ChatPage';
import LearningPage from './pages/LearningPage';
import MentorshipPage from './pages/MentorshipPage';
import OpportunitiesPage from './pages/OpportunitiesPage';
import CommunityPage from './pages/CommunityPage';

const langCycle = ['en', 'hi', 'ta', 'te', 'kn'];

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState('en');

  const handleLanguageToggle = () => {
    const idx = langCycle.indexOf(language);
    setLanguage(langCycle[(idx + 1) % langCycle.length]);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={setCurrentPage} darkMode={darkMode} />;
      case 'dashboard':
        return <DashboardPage onNavigate={setCurrentPage} darkMode={darkMode} language={language} />;
      case 'chat':
        return <ChatPage onNavigate={setCurrentPage} darkMode={darkMode} />;
      case 'learning':
        return <LearningPage darkMode={darkMode} />;
      case 'mentorship':
        return <MentorshipPage darkMode={darkMode} />;
      case 'opportunities':
        return <OpportunitiesPage darkMode={darkMode} />;
      case 'community':
        return <CommunityPage darkMode={darkMode} />;
      default:
        return <LandingPage onNavigate={setCurrentPage} darkMode={darkMode} />;
    }
  };

  return (
    <div className={`${darkMode ? 'bg-gray-950' : 'bg-white'} min-h-screen`}>
      {currentPage !== 'chat' && (
        <Navbar
          currentPage={currentPage}
          onNavigate={setCurrentPage}
          darkMode={darkMode}
          onToggleDark={() => setDarkMode(!darkMode)}
          language={language}
          onToggleLanguage={handleLanguageToggle}
        />
      )}
      <main>
        {renderPage()}
      </main>
      <FloatingMicButton />
    </div>
  );
}
