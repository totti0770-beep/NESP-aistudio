import React, { useState } from 'react';
import { MessageSquare, Users, Calendar as CalendarIcon, Heart, Share2, Plus, X } from 'lucide-react';
import { Language, translations } from '../i18n';
import { showToast } from './ToastProvider';

export function CommunityDashboard({ language }: { language: Language }) {
  const t = translations[language];
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);

  const [newPost, setNewPost] = useState({ content: "" });
  const [posts, setPosts] = useState<any[]>([]);
  React.useEffect(() => {
    import("../services/api").then(m => m.ApiService.getPosts().then(setPosts));
  }, []);
  const handlePost = async (e: React.FormEvent) => {
    e.preventDefault();
    const { ApiService } = await import("../services/api");
    const res = await ApiService.addPost({ content: newPost.content, authorName: "Current User" });
    if (res.success) {
      setIsPostModalOpen(false);
      showToast(language === "ar" ? "تم نشر مشاركتك بنجاح" : "Your post has been published successfully");
      ApiService.getPosts().then(setPosts);
      setNewPost({ content: "" });
    } else {
      showToast("Error adding post");
    }
  };

  const defaultPosts = [
    {
      author: 'Dr. Sarah Jenkins',
      role: 'Head of ICU',
      time: '2 hours ago',
      content: 'Just published a quick guide on the new ventilator models we received this week. It\'s available in the Policies section under Guidelines. Let me know if you have any questions!',
      likes: 24,
      comments: 5
    },
    {
      author: 'Ahmed Al-Sayed',
      role: 'ER Nurse',
      time: '5 hours ago',
      content: 'Huge shoutout to the night shift team yesterday! Handled a 5-car pileup smoothly. You guys are the best.',
      likes: 56,
      comments: 12
    }
  ];

  const events = [
    { title: 'Annual Nursing Symposium', date: 'Aug 15, 2026', time: '09:00 AM - 04:00 PM', location: 'Main Auditorium' },
    { title: 'Mental Health Workshop', date: 'Jul 22, 2026', time: '02:00 PM - 03:30 PM', location: 'Training Room B' },
  ];

  return (
    <div className="space-y-6 relative">
      {/* New Post Modal */}
      {isPostModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden" dir={language === 'ar' ? 'rtl' : 'ltr'}>
            <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-slate-800/50">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-blue-400" />
                {t.new_post}
              </h3>
              <button onClick={() => setIsPostModalOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handlePost} className="p-6 space-y-4">
              <div>
                <textarea value={newPost.content} onChange={e => setNewPost({...newPost, content: e.target.value})} required rows={5} className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white text-sm focus:ring-blue-500 focus:border-blue-500 outline-none resize-none" placeholder={language === 'ar' ? 'بم تفكر؟ شارك أفكارك مع الفريق...' : 'What is on your mind? Share with the team...'}></textarea>
              </div>
              <div className="pt-2 flex gap-3">
                <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-2.5 rounded-lg font-medium transition-colors">
                  {language === 'ar' ? 'نشر الآن' : 'Publish Post'}
                </button>
                <button type="button" onClick={() => setIsPostModalOpen(false)} className="px-6 bg-slate-800 hover:bg-slate-700 text-white py-2.5 rounded-lg font-medium transition-colors border border-slate-700">
                  {language === 'ar' ? 'إلغاء' : 'Cancel'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">{t.community_title}</h1>
          <p className="mt-1 text-slate-400">{t.community_desc}</p>
        </div>
        <div>
          <button 
            onClick={() => setIsPostModalOpen(true)}
            className="inline-flex items-center px-4 py-2 bg-gradient-to-tr from-blue-600 to-cyan-400 hover:from-blue-500 hover:to-cyan-300 text-white text-sm font-medium rounded-lg shadow-lg shadow-blue-500/20 transition-all gap-2"
          >
            <Plus className="w-4 h-4" />
            {t.new_post}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-4">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-slate-800 flex-shrink-0"></div>
              <div className="flex-1">
                <input 
                  type="text" 
                  placeholder={language === 'ar' ? 'شارك شيئاً مع زملائك...' : 'Share something with your colleagues...'} 
                  className="w-full bg-slate-950/50 border border-slate-800 rounded-xl px-4 py-3 text-slate-300 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {[...posts, ...defaultPosts].map((post, idx) => (
              <div key={idx} className="bg-slate-900 rounded-2xl border border-slate-800 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold">
                      {(post.author || post.authorName || "U").charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-white font-medium">{(post.author || post.authorName || "User")}</h4>
                      <p className="text-xs text-slate-500">{(post.role || "Staff")} • {(post.time || "Just now")}</p>
                    </div>
                  </div>
                </div>
                <p className="text-slate-300 mb-6">{post.content}</p>
                <div className="flex items-center gap-6 pt-4 border-t border-slate-800/50">
                  <button onClick={() => window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'سيتم توفير هذه الخاصية قريباً / This feature will be available soon' } }))} className="flex items-center gap-2 text-slate-400 hover:text-red-400 transition-colors">
                    <Heart className="w-4 h-4" />
                    <span className="text-sm">{(post.likes || 0)}</span>
                  </button>
                  <button onClick={() => window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'سيتم توفير هذه الخاصية قريباً / This feature will be available soon' } }))} className="flex items-center gap-2 text-slate-400 hover:text-blue-400 transition-colors">
                    <MessageSquare className="w-4 h-4" />
                    <span className="text-sm">{(post.comments || post.commentsCount || 0)}</span>
                  </button>
                  <button onClick={() => window.dispatchEvent(new CustomEvent('show-toast', { detail: { message: 'سيتم توفير هذه الخاصية قريباً / This feature will be available soon' } }))} className="flex items-center gap-2 text-slate-400 hover:text-emerald-400 transition-colors">
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-800 flex justify-between items-center">
              <h3 className="text-lg leading-6 font-semibold text-white">{t.events}</h3>
              <CalendarIcon className="w-5 h-5 text-slate-500" />
            </div>
            <div className="p-4 space-y-3">
              {events.map((event, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-slate-800 bg-slate-950/50 hover:border-slate-700 transition-colors">
                  <h4 className="text-sm font-medium text-slate-200 mb-2">{event.title}</h4>
                  <div className="space-y-1.5">
                    <p className="text-xs text-slate-400 flex items-center gap-2">
                      <CalendarIcon className="w-3.5 h-3.5 text-blue-400" /> {event.date}
                    </p>
                    <p className="text-xs text-slate-400 flex items-center gap-2">
                      <span className="w-3.5 h-3.5 flex items-center justify-center text-blue-400">⏱</span> {event.time}
                    </p>
                    <p className="text-xs text-slate-400 flex items-center gap-2">
                      <span className="w-3.5 h-3.5 flex items-center justify-center text-blue-400">📍</span> {event.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
