import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Heart, Share2, MoreHorizontal, Send, Image as ImageIcon } from 'lucide-react';
import gsap from 'gsap';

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
  const feedRef = useRef(null);
  const [posts, setPosts] = useState(POSTS);

  const toggleLike = (id) => {
    setPosts(posts.map(post => {
      if (post.id === id) {
        return {
          ...post,
          likes: post.isLiked ? post.likes - 1 : post.likes + 1,
          isLiked: !post.isLiked
        };
      }
      return post;
    }));
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".feed-post", {
        opacity: 0,
        y: 50,
        stagger: 0.15,
        duration: 1,
        ease: "power4.out",
        delay: 0.2
      });
      
      gsap.from(".create-post-box", {
        opacity: 0,
        scale: 0.95,
        duration: 0.8,
        ease: "power2.out"
      });
    }, feedRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={feedRef} className="px-4 pb-6 flex flex-col gap-6">
      {/* Create Post */}
      <div className="create-post-box glass-card p-5">
        <div className="flex gap-4 items-start">
          <img src="https://ui-avatars.com/api/?name=User&background=0D8ABC&color=fff" alt="User" className="w-11 h-11 rounded-2xl object-cover border border-white/10" />
          <div className="flex-1 flex flex-col gap-3">
            <textarea 
              placeholder="Share something with your campus..." 
              className="w-full bg-transparent text-white placeholder:text-neutral-500 outline-none resize-none text-sm min-h-[60px]"
            />
            <div className="flex justify-between items-center pt-2 border-t border-white/5">
              <div className="flex gap-2">
                <button className="p-2 rounded-xl bg-white/5 text-neutral-400 hover:text-primary transition-colors">
                  <ImageIcon size={18} />
                </button>
                <button className="p-2 rounded-xl bg-white/5 text-neutral-400 hover:text-blue-400 transition-colors">
                  <span className="text-[10px] font-bold px-1 uppercase">Poll</span>
                </button>
              </div>
              <button className="px-5 py-2 bg-primary rounded-xl text-white text-xs font-bold flex items-center gap-2 hover:bg-primary-soft transition-colors shadow-lg shadow-primary/20">
                Post <Send size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Posts */}
      {posts.map((post) => (
        <div 
          key={post.id}
          className="feed-post glass-card p-6 flex flex-col gap-5"
        >
          {/* Post Header */}
          <div className="flex justify-between items-start">
            <div className="flex gap-4 items-center">
              <div className="relative">
                <img src={post.avatar} alt={post.author} className="w-12 h-12 rounded-2xl border border-white/10 object-cover shadow-xl" />
                {post.isAnonymous && (
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-dark-bg rounded-full flex items-center justify-center border border-white/20">
                    <div className="w-1.5 h-1.5 bg-neutral-400 rounded-full" />
                  </div>
                )}
              </div>
              <div>
                <h3 className="font-bold text-white flex items-center gap-2 tracking-tight">
                  {post.author}
                  {post.isAnonymous && <span className="text-[9px] px-2 py-0.5 rounded-full bg-dark-card text-neutral-400 font-black uppercase tracking-widest border border-white/5">Secret</span>}
                </h3>
                <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider">{post.department} • {post.time}</p>
              </div>
            </div>
            <button className="p-2 rounded-xl hover:bg-white/5 text-neutral-500 hover:text-white transition-all">
              <MoreHorizontal size={20} />
            </button>
          </div>

          {/* Post Content */}
          <div className="text-neutral-200 text-[15px] leading-relaxed font-medium">
            {post.content}
          </div>

          {/* Post Image */}
          {post.image && (
            <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden mt-1 relative group">
              <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
              <img src={post.image} alt="Post media" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
          )}

          {/* Post Actions */}
          <div className="flex justify-between items-center mt-2 px-2">
            <div className="flex gap-6">
              <button 
                onClick={() => toggleLike(post.id)}
                className={`flex items-center gap-2 transition-all group ${post.isLiked ? 'text-primary' : 'text-neutral-400 hover:text-primary'}`}
              >
                <div className={`p-2 rounded-xl transition-colors ${post.isLiked ? 'bg-primary/20' : 'group-hover:bg-primary/10'}`}>
                  <Heart size={20} className={`${post.isLiked ? 'fill-current' : 'group-active:scale-125 transition-transform'}`} />
                </div>
                <span className="text-sm font-bold">{post.likes}</span>
              </button>
              <button className="flex items-center gap-2 text-neutral-400 hover:text-accent transition-all group">
                <div className="p-2 rounded-xl group-hover:bg-accent/10 transition-colors">
                  <MessageSquare size={20} />
                </div>
                <span className="text-sm font-bold">{post.comments}</span>
              </button>
            </div>
            <button className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-white/5 transition-all">
              <Share2 size={20} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Feed;
