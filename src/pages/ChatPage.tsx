import { useState, useRef, useEffect } from 'react';
import { Send, Mic, MicOff, Bot, ArrowLeft, MoreVertical } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  time: string;
}

interface ChatPageProps {
  onNavigate: (page: string) => void;
  darkMode: boolean;
}

const initialMessages: Message[] = [
  {
    id: '1',
    sender: 'bot',
    text: "Namaste! I am Sakhi, your AI assistant. I can help you with government schemes, loans, education, legal rights, health tips, and much more. How can I help you today?",
    time: 'Now',
  },
];

const suggestedQuestions = [
  "Tell me about government schemes",
  "How to get a loan safely?",
  "What are my legal rights?",
  "Nearest health center",
  "Scholarships for women",
  "How to start a business?",
];

const botResponses: Record<string, string> = {
  "Tell me about government schemes":
    "There are many government schemes for women! Key ones:\n\n🏛️ PM Ujjwala Yojana - Free LPG connection\n💰 Mudra Yojana - Business loan up to ₹10 lakh\n🎓 Beti Bachao Beti Padhao - Education support\n🏠 PM Awas Yojana - Housing scheme\n\nWhich one would you like to know more about?",
  "How to get a loan safely?":
    "Here's how to safely get a loan:\n\n✅ Go to a government bank (SBI, Bank of India)\n✅ Mudra Yojana gives loans up to ₹10 lakh without collateral\n✅ Mahila Udyam Nidhi Scheme for business\n✅ Always read the interest rate carefully\n\n⚠️ Never borrow from unknown apps or moneylenders!\n\nShall I help you find the nearest bank?",
};

export default function ChatPage({ onNavigate, darkMode }: ChatPageProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: text.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const reply = botResponses[text.trim()] ||
        "Thank you for your question! I'm here to help. This feature will connect to our AI backend soon. In the meantime, please explore our Learning Hub or connect with a Mentor for personalized guidance.";

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: reply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className={`flex flex-col h-[calc(100vh-64px)] ${darkMode ? 'bg-gray-950' : 'bg-gray-50'}`}>
      <div className={`${darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-100'} border-b px-4 py-3 flex items-center gap-3`}>
        <button
          onClick={() => onNavigate('dashboard')}
          className={`p-2 rounded-xl transition-colors ${darkMode ? 'hover:bg-gray-800 text-gray-400' : 'hover:bg-gray-100 text-gray-600'}`}
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center">
          <Bot className="w-5 h-5 text-white" />
        </div>

        <div className="flex-1">
          <h2 className={`font-bold text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>Sakhi - AI Assistant</h2>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Online • 10 Languages</span>
          </div>
        </div>

        <button className={`p-2 rounded-xl ${darkMode ? 'text-gray-400 hover:bg-gray-800' : 'text-gray-500 hover:bg-gray-100'}`}>
          <MoreVertical className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div className="flex justify-center">
          <span className={`text-xs px-3 py-1 rounded-full ${darkMode ? 'bg-gray-800 text-gray-400' : 'bg-gray-200 text-gray-600'}`}>
            Today
          </span>
        </div>

        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} gap-2`}>
            {msg.sender === 'bot' && (
              <div className="w-8 h-8 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <Bot className="w-4 h-4 text-white" />
              </div>
            )}
            <div className={`max-w-[78%] sm:max-w-sm`}>
              <div
                className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                  msg.sender === 'user'
                    ? 'bg-gradient-to-br from-pink-500 to-rose-500 text-white rounded-br-sm'
                    : darkMode
                    ? 'bg-gray-800 text-gray-200 rounded-bl-sm'
                    : 'bg-white text-gray-800 shadow-sm rounded-bl-sm'
                }`}
              >
                {msg.text}
              </div>
              <p className={`text-xs mt-1 px-1 ${msg.sender === 'user' ? 'text-right' : ''} ${darkMode ? 'text-gray-600' : 'text-gray-400'}`}>
                {msg.time}
              </p>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-2 items-center">
            <div className="w-8 h-8 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div className={`px-4 py-3 rounded-2xl rounded-bl-sm ${darkMode ? 'bg-gray-800' : 'bg-white shadow-sm'}`}>
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="w-2 h-2 bg-pink-400 rounded-full animate-bounce"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className={`${darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-100'} border-t p-3`}>
        <div className="flex flex-wrap gap-2 mb-3">
          {suggestedQuestions.slice(0, 3).map((q) => (
            <button
              key={q}
              onClick={() => sendMessage(q)}
              className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-colors ${
                darkMode
                  ? 'border-gray-700 text-gray-300 hover:bg-gray-800'
                  : 'border-pink-200 text-pink-600 hover:bg-pink-50'
              }`}
            >
              {q}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setIsListening(!isListening)}
            className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-all ${
              isListening
                ? 'bg-rose-500 text-white'
                : darkMode
                ? 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
            placeholder="Type your question..."
            className={`flex-1 px-4 py-2.5 rounded-2xl text-sm border outline-none transition-all focus:ring-2 focus:ring-pink-300 ${
              darkMode
                ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500'
                : 'bg-gray-50 border-gray-200 text-gray-800 placeholder-gray-400'
            }`}
          />

          <button
            onClick={() => sendMessage(input)}
            disabled={!input.trim()}
            className="w-11 h-11 bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl flex items-center justify-center text-white disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all active:scale-95"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
