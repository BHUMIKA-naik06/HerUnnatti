import { useState } from 'react';
import { Heart, MessageCircle, Share2, PlusCircle, EyeOff, ThumbsUp, Search } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

interface CommunityPageProps {
  darkMode: boolean;
}

const posts = [
  {
    id: 1,
    author: 'Priya S.',
    avatar: 'P',
    color: 'from-pink-400 to-rose-500',
    category: 'Success',
    time: '2 hours ago',
    text: 'I just got my Mudra loan approved! Thank you to everyone here who guided me. I am starting my tailoring business next week. Dreams do come true!',
    likes: 124,
    comments: 23,
    anonymous: false,
    tags: ['#MudraLoan', '#Success', '#Tailoring'],
    pinned: true,
  },
  {
    id: 2,
    author: 'Anonymous',
    avatar: '?',
    color: 'from-gray-400 to-gray-500',
    category: 'Question',
    time: '4 hours ago',
    text: 'My husband does not allow me to work outside. How can I earn from home? Any ideas? I want to be financially independent but it is difficult at home.',
    likes: 89,
    comments: 45,
    anonymous: true,
    tags: ['#HomeIncome', '#Help'],
    pinned: false,
  },
  {
    id: 3,
    author: 'Sunita K.',
    avatar: 'S',
    color: 'from-purple-400 to-violet-500',
    category: 'Tip',
    time: '1 day ago',
    text: 'Tip: The National Scholarship Portal (scholarships.gov.in) has new scholarships for girls! Deadline is March 31. Apply now before it closes. I got ₹20,000 last year!',
    likes: 210,
    comments: 67,
    anonymous: false,
    tags: ['#Scholarship', '#Education', '#NSP'],
    pinned: false,
  },
  {
    id: 4,
    author: 'Rani D.',
    avatar: 'R',
    color: 'from-orange-400 to-amber-500',
    category: 'Support',
    time: '2 days ago',
    text: 'Feeling very alone in my village. No women here are working or studying. Is there anyone from rural areas who felt like this and then changed their life? Need some hope.',
    likes: 156,
    comments: 89,
    anonymous: false,
    tags: ['#RuralWomen', '#Support'],
    pinned: false,
  },
  {
    id: 5,
    author: 'Meena A.',
    avatar: 'M',
    color: 'from-teal-400 to-cyan-500',
    category: 'Info',
    time: '3 days ago',
    text: 'Important: Free health checkup camp for women happening in Jaipur next Saturday at Community Center. Includes checkup for anemia, cancer screening, and maternal health. Spread the word!',
    likes: 178,
    comments: 34,
    anonymous: false,
    tags: ['#Health', '#FreeCheckup', '#Jaipur'],
    pinned: false,
  },
];

const categoryColors: Record<string, string> = {
  Success: 'bg-green-100 text-green-700',
  Question: 'bg-blue-100 text-blue-700',
  Tip: 'bg-yellow-100 text-yellow-700',
  Support: 'bg-rose-100 text-rose-700',
  Info: 'bg-purple-100 text-purple-700',
};

export default function CommunityPage({ darkMode }: CommunityPageProps) {
  const [search, setSearch] = useState('');
  const [likedPosts, setLikedPosts] = useState<Set<number>>(new Set());
  const [showPostModal, setShowPostModal] = useState(false);
  const [newPost, setNewPost] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);

  const toggleLike = (id: number) => {
    setLikedPosts((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const filtered = posts.filter((p) =>
    p.text.toLowerCase().includes(search.toLowerCase()) ||
    p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className={`min-h-screen pb-24 ${darkMode ? 'bg-gray-950' : 'bg-gray-50'}`}>
      <div className="bg-gradient-to-r from-rose-500 via-pink-500 to-fuchsia-600 px-4 sm:px-6 pt-8 pb-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-white text-2xl font-bold mb-1">Community</h1>
          <p className="text-rose-100 text-sm mb-5">Share, support, and grow together</p>

          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search posts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white text-gray-800 placeholder-gray-400 text-sm outline-none"
            />
          </div>

          <button
            onClick={() => setShowPostModal(true)}
            className="w-full flex items-center gap-3 bg-white/20 backdrop-blur-sm text-white/80 px-4 py-3 rounded-2xl text-sm border border-white/30 hover:bg-white/30 transition-colors"
          >
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center font-bold text-sm">P</div>
            Share your story, ask a question...
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 -mt-6 space-y-4">
        {filtered.map((post) => (
          <Card key={post.id} className={`${darkMode ? '!bg-gray-800 !border-gray-700' : ''} ${post.pinned ? 'ring-2 ring-pink-300' : ''}`}>
            <div className="p-5">
              {post.pinned && (
                <div className="flex items-center gap-1 text-xs text-pink-500 font-semibold mb-3">
                  📌 Pinned Post
                </div>
              )}

              <div className="flex items-start gap-3 mb-3">
                <div className={`w-10 h-10 bg-gradient-to-br ${post.color} rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                  {post.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`font-semibold text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {post.author}
                    </span>
                    {post.anonymous && (
                      <span className={`flex items-center gap-0.5 text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                        <EyeOff className="w-3 h-3" /> Anonymous
                      </span>
                    )}
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${categoryColors[post.category] || 'bg-gray-100 text-gray-600'}`}>
                      {post.category}
                    </span>
                  </div>
                  <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>{post.time}</p>
                </div>
              </div>

              <p className={`text-sm leading-relaxed mb-3 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{post.text}</p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {post.tags.map((t) => (
                  <span key={t} className={`text-xs font-medium ${darkMode ? 'text-pink-400' : 'text-pink-600'}`}>{t}</span>
                ))}
              </div>

              <div className={`flex items-center gap-4 pt-3 border-t ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
                <button
                  onClick={() => toggleLike(post.id)}
                  className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                    likedPosts.has(post.id)
                      ? 'text-rose-500'
                      : darkMode
                      ? 'text-gray-400 hover:text-rose-400'
                      : 'text-gray-500 hover:text-rose-500'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${likedPosts.has(post.id) ? 'fill-rose-500' : ''}`} />
                  {post.likes + (likedPosts.has(post.id) ? 1 : 0)}
                </button>
                <button className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${darkMode ? 'text-gray-400 hover:text-blue-400' : 'text-gray-500 hover:text-blue-500'}`}>
                  <MessageCircle className="w-4 h-4" />
                  {post.comments}
                </button>
                <button className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${darkMode ? 'text-gray-400 hover:text-green-400' : 'text-gray-500 hover:text-green-500'}`}>
                  <Share2 className="w-4 h-4" />
                  Share
                </button>
                <button className={`ml-auto flex items-center gap-1.5 text-sm font-medium transition-colors ${darkMode ? 'text-gray-400 hover:text-yellow-400' : 'text-gray-500 hover:text-yellow-500'}`}>
                  <ThumbsUp className="w-4 h-4" />
                  Helpful
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <button
        onClick={() => setShowPostModal(true)}
        className="fixed bottom-24 right-6 z-40 bg-gradient-to-br from-pink-500 to-rose-500 text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-2 font-semibold hover:shadow-2xl transition-all hover:-translate-y-0.5 active:scale-95"
      >
        <PlusCircle className="w-5 h-5" />
        Post
      </button>

      {showPostModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className={`w-full max-w-lg rounded-3xl shadow-2xl ${darkMode ? 'bg-gray-800' : 'bg-white'} p-6`}>
            <h3 className={`text-lg font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Share with Community</h3>

            <textarea
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              placeholder="Share your story, tip, or question..."
              rows={4}
              className={`w-full px-4 py-3 rounded-2xl text-sm border outline-none resize-none focus:ring-2 focus:ring-pink-300 mb-4 ${
                darkMode
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                  : 'bg-gray-50 border-gray-200 text-gray-800 placeholder-gray-400'
              }`}
            />

            <button
              onClick={() => setIsAnonymous(!isAnonymous)}
              className={`flex items-center gap-2 text-sm mb-4 transition-colors ${
                isAnonymous ? 'text-pink-500' : darkMode ? 'text-gray-400' : 'text-gray-500'
              }`}
            >
              <EyeOff className="w-4 h-4" />
              {isAnonymous ? 'Posting anonymously' : 'Post anonymously?'}
            </button>

            <div className="flex gap-3">
              <button
                onClick={() => setShowPostModal(false)}
                className={`flex-1 py-3 rounded-2xl font-semibold text-sm transition-colors ${
                  darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Cancel
              </button>
              <Button
                fullWidth
                className="flex-1"
                onClick={() => setShowPostModal(false)}
                disabled={!newPost.trim()}
              >
                Share Post
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
