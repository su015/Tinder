import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Heart, Share2, MoreHorizontal } from 'lucide-react';

const POSTS = [
  {
    id: 1,
    author: "Sarah Jenkins",
    avatar: "https://ui-avatars.com/api/?name=Sarah+Jenkins&background=random",
    department: "Computer Science, 5th Sem",
    time: "2h ago",
    content: "Just uploaded the complete notes for Database Management Systems. Check the explore tab! 📚✨",
    likes: 42,
    comments: 12,
    isAnonymous: false
  },
  {
    id: 2,
    author: "Anonymous",
    avatar: "https://ui-avatars.com/api/?name=A&background=333&color=fff",
    department: "Hidden",
    time: "5h ago",
    content: "Is anyone else finding the new Data Structures assignment extremely difficult or is it just me? I've been stuck on Q3 for hours. 😭",
    likes: 89,
    comments: 45,
    isAnonymous: true
  },
  {
    id: 3,
    author: "Mike Ross",
    avatar: "https://ui-avatars.com/api/?name=Mike+Ross&background=random",
    department: "Business Admin, 3rd Sem",
    time: "1d ago",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    content: "Campus looking beautiful today after the rain! 🌧️🎓",
    likes: 156,
    comments: 8,
    isAnonymous: false
  }
];

const Feed = () => {
  return (
    <div className="px-4 pb-6 flex flex-col gap-6">
      {/* Create Post */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-4"
      >
        <div className="flex gap-3 items-center">
          <img src="https://ui-avatars.com/api/?name=User&background=0D8ABC&color=fff" alt="User" className="w-10 h-10 rounded-full" />
          <div className="flex-1 glass-panel px-4 py-2.5 rounded-full text-slate-400 text-sm">
            What's on your mind?
          </div>
        </div>
      </motion.div>

      {/* Posts */}
      {POSTS.map((post, idx) => (
        <motion.div 
          key={post.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          className="glass-card p-5 flex flex-col gap-4"
        >
          {/* Post Header */}
          <div className="flex justify-between items-start">
            <div className="flex gap-3 items-center">
              <img src={post.avatar} alt={post.author} className="w-12 h-12 rounded-full border border-white/10" />
              <div>
                <h3 className="font-semibold text-white flex items-center gap-2">
                  {post.author}
                  {post.isAnonymous && <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-700 text-slate-300">Anon</span>}
                </h3>
                <p className="text-xs text-slate-400">{post.department} • {post.time}</p>
              </div>
            </div>
            <button className="text-slate-400 hover:text-white transition-colors">
              <MoreHorizontal size={20} />
            </button>
          </div>

          {/* Post Content */}
          <div className="text-slate-200 text-sm leading-relaxed">
            {post.content}
          </div>

          {/* Post Image */}
          {post.image && (
            <div className="w-full h-48 rounded-xl overflow-hidden mt-2">
              <img src={post.image} alt="Post media" className="w-full h-full object-cover" />
            </div>
          )}

          {/* Post Actions */}
          <div className="flex justify-between items-center mt-2 pt-4 border-t border-white/5">
            <button className="flex items-center gap-2 text-slate-400 hover:text-primary transition-colors text-sm font-medium">
              <Heart size={18} /> {post.likes}
            </button>
            <button className="flex items-center gap-2 text-slate-400 hover:text-blue-400 transition-colors text-sm font-medium">
              <MessageSquare size={18} /> {post.comments}
            </button>
            <button className="flex items-center gap-2 text-slate-400 hover:text-green-400 transition-colors text-sm font-medium">
              <Share2 size={18} /> Share
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default Feed;
